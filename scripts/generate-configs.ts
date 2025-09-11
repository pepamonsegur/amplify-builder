import axios from 'axios';
import { writeFileSync, mkdirSync, existsSync, readdirSync, statSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { AssetManager } from './asset-manager.js';
import { adjustImagePathsInConfig } from '../src/utils/imagePaths';

dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));

const token = process.env.AIRTABLE_TOKEN;
const baseId = process.env.AIRTABLE_BASE_ID;
const tableName = process.env.AIRTABLE_TABLE_NAME;
const isDevelopment = process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'dev' || !process.env.NODE_ENV;

const hasAirtableConfig = token && baseId && tableName;

if (!hasAirtableConfig) {
  if (isDevelopment) {
    console.warn('⚠️ Missing Airtable environment variables - using sample configs in development');
    console.log('📝 To generate real configs, set AIRTABLE_TOKEN in your .env.local');
  } else {
    console.error('❌ Missing Airtable environment variables in production environment');
    console.error('📝 Required environment variables: AIRTABLE_TOKEN, AIRTABLE_BASE_ID, AIRTABLE_TABLE_NAME');
    process.exit(1);
  }
}

type AirtableFields = {
  Artists?: string[];
  Favicon?: { url: string }[];
  [key: `Hero ${string}` | `SEO ${string}` | `${string} JSON` | `${string}`]: string | string[] | { url: string }[] | undefined;
};

type AirtableHighlightRecord = {
  fields: {
    ['Name']: string;
    ['Description']: string;
    ['Image']?: { url: string }[];
  };
};

type ArtistSliderItem = {
  name: string;
  genre: string;
  subtitle?: string;
  slug?: string;
  image: string;
  order?: number | string;
};

type FestivalConfig = {
  hero: {
    image: string;
    logo: string;
    videoSrc?: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
    ctaLabelSecondary: string;
    ctaLink: string;
    ctaLinkSecondary: string;
    logoMobile?: string;
    festivalName: string;
    festivalDates: string;
    festivalLocation: string;
  };
  favicon?: string;
  tickets?: Record<string, unknown>;
  oneTicket?: Record<string, unknown>;
  countdown: {
    target?: string;
    title?: string;
    labels?: unknown;
  };
  accommodations: unknown[];
  transport?: Record<string, unknown>;
  map?: Record<string, unknown>;
  tiktok?: Record<string, unknown>;
  faqs?: unknown[];
  artistSlider: {
    title: string;
    subtitle: string;
    artists: unknown[];
  };
  infoBlocks: unknown[];
  social?: Record<string, unknown>;
  highlights: unknown[];
  highlightsTitle: string;
  legal?: unknown[];
  utmParams?: {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_content?: string;
    landing_tag?: string;
  };
  seo: {
    title: string;
    description: string;
    image: string;
    themeColor: string;
    robots: string;
    canonicalUrl: string;
  };
  gtm: {
    id: string;
  };
};

function safeParse<T>(label: string, value: string | undefined): T | undefined {
  try {
    if (!value) return undefined;
    if (typeof value === 'string') return JSON.parse(value);
    if (typeof value === 'object') return value as T;
    return JSON.parse(value) as T;
  } catch (error) {
    console.error(`❌ Failed to parse ${label}:`, error);
    return undefined;
  }
}

function safeParseField<T>(label: string, value: unknown): T | undefined {
  try {
    if (!value) return undefined;

    if (typeof value === 'object') return value as T;

    if (Array.isArray(value) && typeof value[0] === 'string') {
      return JSON.parse(value[0]) as T;
    }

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

function isAirtableFields(obj: unknown): obj is AirtableFields {
  return typeof obj === 'object' && obj !== null;
}

async function fetchAirtableConfig(festival: string, lang: string = 'en'): Promise<FestivalConfig | null> {
  const nodeId = `${festival}-${lang}`;
  const filterFormula = `{Node ID}='${nodeId}'`;
  const url = `https://api.airtable.com/v0/${baseId}/${tableName}?filterByFormula=${encodeURIComponent(filterFormula)}&view=Grid%20view`;

  try {
    const res = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const records = res.data.records;

    console.log(`🛬 Airtable response for ${nodeId}:`, records[0]?.fields ? '✅ Found' : '❌ Not found');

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
          ['Image URL']?: { url: string }[];
          ['order']?: number | string;
        };
      };

      artistSlider = (artistRes.data.records as AirtableArtistRecord[]).map((artist) => {
        const af = artist.fields;
        return {
          name: af['Artist Name'],
          genre: af['Genre'] ?? '',
          image: getUrl(af['Image URL']?.[0]) ?? '',
          order: af['order'],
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

  const faqUrl = `https://api.airtable.com/v0/${baseId}/FAQ?filterByFormula={Node ID}='${nodeId}'&sort[0][field]=faq_order&sort[0][direction]=asc`;

  const faqRes = await axios.get(faqUrl, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const faqRecords = faqRes.data.records || [];
  
  // Check if FAQs have group titles (new grouped format)
  const hasGroupTitles = faqRecords.some((record: AirtableHighlightRecord) => 
    record.fields['Group Title'] || record.fields['Group']
  );
  
  let parsedFaqs;
  
  if (hasGroupTitles) {
    // Grouped FAQ format
    const groupedFaqs: Record<string, Array<{question: string; answer: string; order: number}>> = {};
    
    faqRecords.forEach((record: AirtableHighlightRecord) => {
      const f = record.fields;
      const groupTitle = f['Group Title'] || f['Group'] || 'General';
      const faq = {
        question: f['Question'] || '',
        answer: f['Answer'] || '',
        order: f['faq_order'] || 0,
      };
      
      if (!groupedFaqs[groupTitle]) {
        groupedFaqs[groupTitle] = [];
      }
      groupedFaqs[groupTitle].push(faq);
    });
    
    // Convert to array format with group titles
    parsedFaqs = Object.entries(groupedFaqs).map(([title, faqs]) => ({
      title,
      faqs: faqs.sort((a, b) => (a.order || 0) - (b.order || 0)),
      order: 0, // You can add group_order field if needed
    }));
  } else {
    // Simple FAQ format (backward compatible)
    parsedFaqs = faqRecords.map((record: AirtableHighlightRecord) => {
      const f = record.fields;
      return {
        question: f['Question'] || '',
        answer: f['Answer'] || '',
        order: f['faq_order'] || 0,
      };
    });
  }

  const rawTikTok = extractString(fields['TikTok JSON']);
  const tiktok: unknown = safeParse("TikTok JSON", rawTikTok);

  
  const rawTarget = fields['Countdown Target'];
  
  let countdownTarget: string | undefined = undefined;
  
  if (typeof rawTarget === 'string') {
    countdownTarget = new Date(rawTarget).toISOString();
  } else if (Array.isArray(rawTarget) && typeof rawTarget[0] === 'string') {
    countdownTarget = new Date(rawTarget[0]).toISOString();
  } else if (rawTarget instanceof Date) {
    countdownTarget = rawTarget.toISOString();
  } else if (
    typeof rawTarget === 'object' &&
    rawTarget !== null &&
    'date' in rawTarget &&
    typeof (rawTarget as { date: unknown }).date === 'string'
  ) {
    countdownTarget = new Date((rawTarget as { date: string }).date).toISOString();
  }

  function extractString(value: unknown): string {
    if (typeof value === 'string') return value;
    if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
    if (
      typeof value === 'object' &&
      value !== null &&
      'date' in value &&
      typeof (value as { date: unknown }).date === 'string'
    ) {
      return (value as { date: string }).date;
    }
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

  function extractAttachmentUrl(field: unknown): string | undefined {
    if (Array.isArray(field) && field.length > 0 && typeof field[0]?.url === 'string') {
      return field[0].url;
    }
    return undefined;
  }

  return {
    hero: {
      image: getUrl(fields["Hero Image"]?.[0]) ?? '',
      logo: getUrl(fields["Logo"]?.[0]) ?? '',
      videoSrc: getUrl(fields["video"]?.[0]) ?? undefined,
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
    tickets: safeParse<Record<string, unknown>>("Tickets JSON", extractString(fields["Tickets JSON"])) as Record<string, unknown> | undefined,
    oneTicket: safeParse<Record<string, unknown>>("One Ticket JSON", extractString(fields["One Ticket JSON"])) as Record<string, unknown> | undefined,
    countdown: {
      target: countdownTarget,
      title: normalizeText(fields["Countdown Title"]) || undefined,
      labels: safeParseField<unknown>("Countdown Labels JSON", fields["Countdown Labels JSON"]),
    },
    accommodations: safeParse("Accommodations JSON", extractString(fields["Accommodations JSON"])) ?? [],
    transport: safeParse("Transport JSON", extractString(fields["Transport JSON"])),
    map: safeParse("Map JSON", extractString(fields["Map JSON"])),
    tiktok: tiktok as Record<string, unknown> | undefined,
    faqs: parsedFaqs,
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
      title: normalizeText(fields["seoTitle"]),
      description: normalizeText(fields["seoDescription"]),
      image: extractAttachmentUrl(fields["ogImageUrl"]) ?? '',
      themeColor: normalizeText(fields["Theme Color"]),
      robots: normalizeText(fields["Robots"]),
      canonicalUrl: normalizeText(fields["Canonical URL"]),
    },
    gtm: {
      id: normalizeText(fields["gtmId"]),
    }
  };
}

function getAvailableLanguages(festival: string): string[] {
  const festivalsDir = join(__dirname, '..', 'src', 'festivals');
  const festivalDir = join(festivalsDir, festival);
  
  if (!existsSync(festivalDir)) {
    console.warn(`⚠️ Festival directory not found: ${festivalDir}`);
    return ['en'];
  }
  
  try {
    const items = readdirSync(festivalDir);
    const languages = items.filter(item => {
      const itemPath = join(festivalDir, item);
      return statSync(itemPath).isDirectory() && /^[a-z]{2}$/.test(item);
    });
    
    if (languages.length === 0) {
      console.log(`📝 No language subfolders found for ${festival}, using default 'en'`);
      return ['en'];
    }
    
    console.log(`🌍 Detected languages for ${festival}: ${languages.join(', ')}`);
    return languages;
  } catch (error) {
    console.error(`❌ Error reading festival directory ${festivalDir}:`, error);
    return ['en'];
  }
}

async function generateSampleConfig(festival: string): Promise<boolean> {
  if (!isDevelopment) {
    console.error('❌ Sample config generation is only allowed in development environment');
    return false;
  }
  
  const sampleConfig: FestivalConfig = {
    hero: {
      image: "",
      logo: "",
      title: `${festival.charAt(0).toUpperCase() + festival.slice(1)} Festival`,
      subtitle: `Experience the best in ${festival}`,
      ctaLabel: "Get Tickets",
      ctaLabelSecondary: "Learn More",
      ctaLink: "#tickets",
      ctaLinkSecondary: "#about",
      festivalName: festival.charAt(0).toUpperCase() + festival.slice(1),
      festivalDates: "2024",
      festivalLocation: "Amsterdam",
      logoMobile: ""
    },
    favicon: "",
    tickets: {
      tickets: []
    },
    oneTicket: {
      tickets: []
    },
    countdown: {
      target: "",
      title: `Countdown to ${festival.charAt(0).toUpperCase() + festival.slice(1)}`,
      labels: {}
    },
    accommodations: [],
    transport: {},
    map: {},
    tiktok: {
      headline: "",
      videos: []
    },
    faqs: [],
    artistSlider: {
      title: "Featured Artists",
      subtitle: "Discover amazing talent",
      artists: []
    },
    infoBlocks: [],
    social: {
      links: [],
      label: ""
    },
    highlights: [],
    highlightsTitle: "Highlights",
    legal: [],
    utmParams: {
      utm_source: "",
      utm_medium: "",
      utm_campaign: "",
      utm_content: "",
      landing_tag: "",
      },
    seo: {
      title: `${festival.charAt(0).toUpperCase() + festival.slice(1)} Festival`,
      description: `Experience the best in ${festival}`,
      image: "",
      themeColor: "#000000",
      robots: "index,follow",
      canonicalUrl: ""
    },
    gtm: {
      id: ""
    }
  };

  const configsDir = join(__dirname, '..', 'src', 'configs');
  const configPath = join(configsDir, `${festival}-en.json`);

  if (!existsSync(configsDir)) {
    mkdirSync(configsDir, { recursive: true });
  }

      // Process image paths to be relative
    const processedSampleConfig = adjustImagePathsInConfig(sampleConfig);
  writeFileSync(configPath, JSON.stringify(processedSampleConfig, null, 2));
  console.log(`✅ Generated sample config: ${configPath}`);
  
  return true;
}

async function generateConfig(festival: string, lang: string = 'en'): Promise<boolean> {
  console.log(`📦 Generating config for ${festival}-${lang}...`);
  
  if (hasAirtableConfig) {
    let config = await fetchAirtableConfig(festival, lang);
    
    if (!config) {
      console.error(`❌ Failed to generate config for ${festival}-${lang}`);
      return false;
    }

    const assetManager = new AssetManager(festival);
    
    const urls = assetManager.extractUrlsFromConfig(config);
    console.log(`🔍 Found ${urls.length} Airtable URLs in config`);
    
    if (urls.length > 0) {
      console.log(`📥 Processing static assets for ${festival}...`);
      const faviconUrl = config.favicon;
      const urlMappings = await assetManager.processUrls(urls, faviconUrl);
      
      if (Object.keys(urlMappings).length > 0) {
        console.log(`🔄 Replacing URLs in config...`);
        const updatedConfig = assetManager.replaceUrlsInConfig(config, urlMappings);
        
        const stats = assetManager.getStats();
        console.log(`📊 Asset stats: ${stats.totalFiles} files, ${(stats.totalSize / 1024 / 1024).toFixed(1)}MB total`);
        
        // In development, keep original URLs from Airtable
        config = isDevelopment ? config : updatedConfig;
      }
      
      assetManager.cleanupOrphanedFiles();
    }

    // Process video separately if it exists
    if (config.hero?.videoSrc && config.hero.videoSrc.includes('airtableusercontent.com')) {
      console.log(`🎥 Processing video separately: ${config.hero.videoSrc}`);
      const videoPath = await assetManager.processVideoUrl(config.hero.videoSrc);
      if (videoPath) {
        // Keep the festival-specific path for video
        config.hero.videoSrc = videoPath;
      }
    }

    const configsDir = join(__dirname, '..', 'src', 'configs');
    const configPath = join(configsDir, `${festival}-${lang}.json`);

    if (!existsSync(configsDir)) {
      mkdirSync(configsDir, { recursive: true });
    }

    // Process image paths to be relative
    const processedConfig = adjustImagePathsInConfig(config);
    writeFileSync(configPath, JSON.stringify(processedConfig, null, 2));
    console.log(`✅ Generated ${configPath}`);
    
    return true;
  } else if (isDevelopment) {
    console.log(`🛠️ Using sample config for ${festival}-${lang} in development`);
    return await generateSampleConfig(festival);
  } else {
    console.error(`❌ Cannot generate config for ${festival}-${lang} - missing Airtable configuration in production`);
    return false;
  }
}

async function main() {
  const siteName = process.env.SITE_NAME;
  const generateAll = process.argv.includes('--all');

  console.log('🚀 Starting config generation...');
  console.log(`🌍 Environment: ${isDevelopment ? 'development' : 'production'}`);
  console.log(`📋 Site: ${siteName || 'all'}`);

  if (siteName) {
    const languages = getAvailableLanguages(siteName);
    let successCount = 0;
    
    for (const lang of languages) {
      const success = await generateConfig(siteName, lang);
      if (success) successCount++;
    }
    
    console.log(`✅ Generated ${successCount}/${languages.length} configs for ${siteName}`);
    
    if (successCount === 0 && !isDevelopment) {
      console.error('❌ Failed to generate any configs in production environment');
      process.exit(1);
    }
  } else if (generateAll) {
    const festivalsDir = join(__dirname, '..', 'src', 'festivals');
    let festivals: string[] = [];
    try {
      festivals = readdirSync(festivalsDir).filter(item => {
        const itemPath = join(festivalsDir, item);
        return statSync(itemPath).isDirectory();
      });
    } catch (error) {
      console.error('❌ Error reading festivals directory:', error);
      process.exit(1);
    }
    let totalSuccess = 0;
    let totalConfigs = 0;
    
    for (const festival of festivals) {
      const languages = getAvailableLanguages(festival);
      totalConfigs += languages.length;
      
      for (const lang of languages) {
        const success = await generateConfig(festival, lang);
        if (success) totalSuccess++;
      }
    }
    
    console.log(`✅ Generated ${totalSuccess}/${totalConfigs} total configs`);
    
    if (totalSuccess === 0 && !isDevelopment) {
      console.error('❌ Failed to generate any configs in production environment');
      process.exit(1);
    }
  } else {
    console.error('❌ Please set SITE_NAME environment variable or use --all');
    process.exit(1);
  }
}

main().catch(console.error); 