import axios from 'axios';
import type {
  Artist,
  AirtableHighlightRecord,
  TikTokBlock,
  FestivalConfig,
  CountdownConfig,
} from '../src/types';

const token = import.meta.env.VITE_AIRTABLE_TOKEN;
const baseId = import.meta.env.VITE_AIRTABLE_BASE_ID;
const tableName = import.meta.env.VITE_AIRTABLE_TABLE_NAME;

export function safeParse<T>(label: string, value: string | undefined): T | undefined {
  try {
    if (!value) return undefined;
    if (typeof value === 'string') return JSON.parse(value);
    if (typeof value === 'object') return value;
    return JSON.parse(value) as T;
  } catch (error) {
    console.error(`❌ Failed to parse ${label}:`, error);
    return undefined;
  }
}

export function safeParseField<T>(label: string, value: unknown): T | undefined {
  try {
    if (!value) return undefined;

    // Si ya es un objeto (no string), lo devolvemos directo
    if (typeof value === 'object') return value as T;

    // Si es un array con un string (como suele venir de Airtable), usamos el primero
    if (Array.isArray(value) && typeof value[0] === 'string') {
      return JSON.parse(value[0]) as T;
    }

    // Si es un string plano, parseamos
    if (typeof value === 'string') {
      return JSON.parse(value) as T;
    }

    console.warn(`⚠️ ${label} has unrecognized type:`, value);
    return undefined;
  } catch (error) {
    console.error(`❌ Failed to parse ${label}:`, error);
    return undefined;
  }
}

function getUrl(value: unknown): string | null {
  if (typeof value === 'string') return value;
  if (
    typeof value === 'object' &&
    value !== null &&
    'url' in value &&
    typeof (value as { url: unknown }).url === 'string'
  ) {
    return (value as { url: string }).url;
  }
  return null;
}

type AirtableFields = {
  Artists?: string[];
  Favicon?: { url: string }[];
  [key: `Hero ${string}` | `SEO ${string}` | `${string} JSON` | `${string}`]: string | string[] | { url: string }[] | undefined;
};

export type ArtistSliderItem = {
  name: string;
  genre: string;
  subtitle?: string;
  slug?: string;
  image: string;
};

export async function fetchAirtableConfig(festival: string, lang: string = 'en'): Promise<FestivalConfig | null> {
  const nodeId = `${festival}-${lang}`;
  const filterFormula = `{Node ID}='${nodeId}'`;
  const url = `https://api.airtable.com/v0/${baseId}/${tableName}?filterByFormula=${encodeURIComponent(filterFormula)}&view=Grid%20view`;

  if (!token || !baseId || !tableName) {
    console.error('❌ Missing Airtable environment variables');
    return null;
  }

  try {
    const res = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const records = res.data.records;

    console.log('🛬 Airtable response fields:', records[0]?.fields);

    if (!records || records.length === 0) {
      console.warn(`⚠️ No Airtable config found for nodeId: ${nodeId}`);
      return null;
    }

    const fields = records[0].fields;
    if (!isAirtableFields(fields)) {
      console.error('❌ Invalid fields format received from Airtable');
      return null;
    }

    const artistIds: string[] = fields.Artists ?? [];
    let artistSlider: Artist[] = [];

    if (artistIds.length > 0) {
      const artistQuery = artistIds.map(id => `RECORD_ID()='${id}'`).join(', ');
      const artistUrl = `https://api.airtable.com/v0/${baseId}/Artists?filterByFormula=OR(${artistQuery})`;

      const artistRes = await axios.get(artistUrl, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      type AirtableArtistRecord = {
        fields: {
          ['Artist Name']: string;
          ['Genre']?: string;
          ['Image URL']?: { url: string }[];
        };
      };

      artistSlider = (artistRes.data.records as AirtableArtistRecord[]).map((artist) => {
        const af = artist.fields;
        return {
          name: af['Artist Name'],
          genre: af['Genre'] ?? '',
          image: getUrl(af['Image URL']?.[0]) ?? '',
        };
      });
    }

    return await transformAirtableFieldsToConfig(nodeId, fields, artistSlider);
  } catch (err: unknown) {
    if (axios.isAxiosError(err)) {
      console.error('❌ Airtable Axios error:', err.response?.data || err.message);
    } else {
      console.error('❌ Unknown error fetching Airtable config:', err);
    }
    return null;
  }
}

function isAirtableFields(obj: unknown): obj is AirtableFields {
  return typeof obj === 'object' && obj !== null;
}

async function transformAirtableFieldsToConfig(
  nodeId: string,
  fields: AirtableFields,
  artistSlider: ArtistSliderItem[]
): Promise<FestivalConfig> {
  const highlightsUrl = `https://api.airtable.com/v0/${baseId}/Highlights?filterByFormula={Node ID}='${nodeId}'`;

  const highlightsRes = await axios.get(highlightsUrl, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

   const parsedHighlights = (highlightsRes.data.records || []).map((record: AirtableHighlightRecord) => {
    const f = record.fields;
    return {
      title: f['Name'] || '',
      description: f['Description'] || '',
      image: getUrl(f['Image']?.[0]) || '',
    };
  });

  const rawTikTok = extractString(fields['TikTok JSON']);
  const tiktok: TikTokBlock | undefined = safeParse("TikTok JSON", rawTikTok);

  const countdownRaw = safeParseField<CountdownConfig>("Countdown Labels JSON", fields["Countdown Labels JSON"]);

  function extractString(value: unknown): string {
    if (typeof value === 'string') return value;
    if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
    return '';
  }

  function normalizeText(value: unknown): string {
    if (typeof value === 'string') return value;
    if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
    if (
      typeof value === 'object' &&
      value !== null &&
      'url' in value &&
      typeof (value as { url: unknown }).url === 'string'
    ) {
      return (value as { url: string }).url;
    }
    return '';
  }

  return {
    hero: {
      image: getUrl(fields["Hero Image"]?.[0]) ?? '',
      logo: getUrl(fields["Logo"]?.[0]) ?? '',
      title: normalizeText(fields["Hero Title"]),
      subtitle: normalizeText(fields["Hero Subtitle"]),
      ctaLabel: normalizeText(fields["Hero CTA Label"]),
      ctaLabelSecondary: normalizeText(fields["Hero CTA Label Secondary"]),
      ctaLink: normalizeText(fields["Hero CTA Link"]),
      ctaLinkSecondary: normalizeText(fields["Hero CTA Link Secondary"]),
      logoMobile: getUrl(fields['Logo Mobile']?.[0]) ?? undefined,
      festivalName: normalizeText(fields["Festival Name"]),
      festivalDates: normalizeText(fields["Festival Dates"]),
      festivalLocation: normalizeText(fields["Festival Location"]),
    },
    favicon: getUrl(fields['Favicon']?.[0]) ?? undefined, 
    tickets: safeParse("Tickets JSON", extractString(fields["Tickets JSON"])) ?? undefined,
    countdown: {
      title: countdownRaw?.title ?? undefined,
      labels: countdownRaw?.labels,
    },
    accommodations: safeParse("Accommodations JSON", extractString(fields["Accommodations JSON"])) ?? [],
    transport: safeParse("Transport JSON", extractString(fields["Transport JSON"])),
    map: safeParse("Map JSON", extractString(fields["Map JSON"])),
    tiktok,
    faqs: safeParse("FAQs JSON", JSON.parse(extractString(fields["FAQs JSON"]))),
    artistSlider: {
      title: normalizeText(fields["Artist Slider Title"]),
      subtitle: normalizeText(fields["Artist Slider Subtitle"]),
      artists: artistSlider,
    },
    infoBlocks: safeParse("Info Block JSON", extractString(fields["Info Block JSON"])) || [],
    social: safeParse("Social JSON", extractString(fields["Social JSON"])),
    highlights: parsedHighlights,
    highlightsTitle: normalizeText(fields["Highlights Title"]),
    legal: safeParse("Legal JSON", extractString(fields["Legal JSON"])),
    seo: {
      title: normalizeText(fields["SEO Title"]),
      description: normalizeText(fields["SEO Description"]),
      image: getUrl(fields["SEO Image"]?.[0]) ?? '',
      themeColor: normalizeText(fields["Theme Color"]),
      robots: normalizeText(fields["Robots"]),
      canonicalUrl: normalizeText(fields["Canonical URL"]),
    },
    gtm: {
      id: normalizeText(fields["GTM ID"]),
    }
  };
}