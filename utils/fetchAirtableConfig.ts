import axios from 'axios';

const token = import.meta.env.VITE_AIRTABLE_TOKEN;
const baseId = import.meta.env.VITE_AIRTABLE_BASE_ID;
const tableName = import.meta.env.VITE_AIRTABLE_TABLE_NAME;

function safeParse(fieldName: string, json: unknown, fallback = null) {
  if (typeof json === 'object') return json;
  try {
    return JSON.parse(json as string);
  } catch (e: unknown) {
    console.warn(`❗️Invalid JSON in field "${fieldName}":`, json, 'Error:', e);
    return fallback;
  }
}

type AirtableFields = {
  Artists?: string[];
  [key: `Hero ${string}` | `SEO ${string}` | `${string} JSON` | `${string}`]: string | string[] | { url: string }[] | undefined;
};

export async function fetchAirtableConfig(festival: string, lang: string = 'en') {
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

    let artistSlider: ArtistSliderItem[] = [];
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
          ['Subtitle']?: string;
          ['Slug']?: string;
          ['Image URL']?: { url: string }[];
        };
      };
    
      artistSlider = (artistRes.data.records as AirtableArtistRecord[]).map((artist) => {
        const af = artist.fields;
        return {
          name: af['Artist Name'],
          genre: af['Genre'] ?? '',
          subtitle: af['Subtitle'] ?? '',
          slug: af['Slug'] ?? '',
          image: af['Image URL']?.[0]?.url ?? '',
        };
      });
    }

    return transformAirtableFieldsToConfig(fields, artistSlider);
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

function transformAirtableFieldsToConfig(fields: AirtableFields, artistSlider: ArtistSliderItem[]) {
  const parsedHighlights = safeParse("Highlights JSON", fields["Highlights JSON"]);

  return {
    hero: {
      image: fields["Hero Image"]?.[0]?.url ?? null,
      title: fields["Hero Title"],
      subtitle: fields["Hero Subtitle"],
      ctaLabel: fields["Hero CTA Label"],
      ctaLabelSecondary: fields["Hero CTA Label Secondary"],
      ctaLink: fields["Hero CTA Link"],
      ctaLinkSecondary: fields["Hero CTA Link Secondary"],
      logo: fields['Logo']?.[0]?.url || null,
      logoMobile: fields['Logo Mobile']?.[0]?.url || null,
      festivalName: fields["Festival Name"],
      festivalDates: fields["Festival Dates"],
      festivalLocation: fields["Festival Location"],
    },
    tickets: safeParse("Tickets JSON", fields["Tickets JSON"]),
    countdown: {
      target: fields["Countdown Target"],
      labels: safeParse("Countdown Labels JSON", fields["Countdown Labels JSON"]),
    },
    accommodations: safeParse("Accommodations JSON", fields["Accommodations JSON"]),
    transport: safeParse("Transport JSON", fields["Transport JSON"]),
    map: safeParse("Map JSON", fields["Map JSON"]),
    tiktok: safeParse("TikTok JSON", fields["TikTok JSON"]),
    faqs: safeParse("FAQs JSON", fields["FAQs JSON"]),
    artistSlider: {
      title: fields["Artist Slider Title"] ?? '',
      subtitle: fields["Artist Slider Subtitle"] ?? '',
      artists: artistSlider,
    },
    social: safeParse("Social JSON", fields["Social JSON"] || 'null'),
    highlights: parsedHighlights?.highlights ?? [],
    highlightsTitle: parsedHighlights?.title ?? '',
    seo: {
      title: fields["SEO Title"] ?? '',
      description: fields["SEO Description"] ?? '',
      image: fields["SEO Image"]?.[0]?.url ?? '',
      themeColor: fields["Theme Color"] ?? '',
      robots: fields["Robots"] ?? '',
      canonicalUrl: fields["Canonical URL"] ?? '',
    },
    gtm: {
      id: fields["GTM ID"] ?? '',
    }
  };
}