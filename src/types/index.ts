export type Hero = {
  image: string;
  logo: string;
  videoSrc?: string;
  logoMobile?: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaLink: string;
  ctaLabelSecondary?: string;
  ctaLinkSecondary?: string;
  festivalName?: string;
  festivalDates?: string;
  festivalLocation?: string;
};

export type Ticket = {
  id: number;
  name: string;
  description: string;
  descriptionExtra?: string;
  tooltip?: string;
  payment?: string;
  title?: string;
  price: string;
  oldTitle?: string;
  oldPrice?: string;
  cta?: string;
  secondaryCta?: string;
  url?: string;
  secondary_url?: string;
};

export type TicketCarouselProps = {
  title: string;
  price: string;
  oldTitle?: string;
  oldPrice?: string;
  cta: string;
  tickets: Ticket[];
};

export type Accommodation = {
  title: string;
  description?: string;
  image?: string;
  subhead?: string;
  link?: string;
  distance: string;
  price: string;
  url?: string;
};

export type Transport = {
  title: string;
  subtitle?: string;
  items: {
    label: string;
    description?: string;
    image?: string;
  }[];
};

export type MapData = {
  url: string;
  title?: string;
  subtitle?: string;
};

export type TikTokBlock = {
  headline: string;
  subtitle?: string;
  videos: { embedUrl: string }[];
};

export type FAQ = {
  question: string;
  answer: string;
  order?: number;
};

export type FAQGroup = {
  title: string;
  faqs: FAQ[];
  order?: number;
};

export type Artist = {
  order?: string | number;
  name: string;
  genre: string;
  image: string;
};

export type ArtistSlider = {
  title: string;
  subtitle?: string;
  artists: Artist[];
};

export type InfoBlock = {
  title: string;
  description?: string;
  icon?: string;
  content?: string;
};

export type SocialLinksProps = {
  label?: string;
  links?: SocialLink[];
};

export type LegalLinksProps = {
  termsLink?: string;
  privacyLink?: string;
  cookiesLink?: string;
};

export type Highlight = {
  title: string;
  description: string;
  image: string;
};

export type CountdownConfig = {
  target?: string;
  title?: string;
  logoMobile?: string
  labels?: {
    days?: string;
    hours?: string;
    minutes?: string;
    seconds?: string;
  };
};

export type SEO = {
  title: string;
  description: string;
  image: string;
  themeColor?: string;
  robots?: string;
  canonicalUrl?: string;
};

export type UTMParams = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  landing_tag?: string;
};

export type GTM = {
  id?: string;
};

// Google Analytics gtag function type declaration
declare global {
  function gtag(
    command: 'event',
    action: string,
    parameters: {
      event_category: string;
      event_action: string;
      event_label: string;
      [key: string]: unknown;
    }
  ): void;
}

type AirtableAttachment = {
  id: string;
  url: string;
  filename: string;
  size: number;
  type: string;
  thumbnails?: {
    small?: { url: string; width: number; height: number };
    large?: { url: string; width: number; height: number };
    full?: { url: string; width: number; height: number };
  };
};

export type AirtableHighlightRecord = {
  fields: {
    Name: string;
    Subtitle?: string;
    Slug?: string;
    Image?: AirtableAttachment[]; // ✅ Tipado correcto
    Description?: string;
  };
};

export type SocialLink = {
  platform: string;
  url: string;
};

export type LegalLink = {
  label: string;
  url: string;
};

export type FestivalConfig = {
  hero: Hero;
  tickets?: TicketCarouselProps;
  accommodations?: Accommodation[];
  transport?: Transport;
  map?: MapData;
  tiktok?: TikTokBlock;
  faqs?: FAQ[] | FAQGroup[];
  oneTicket?: TicketCarouselProps;
  artistSlider?: ArtistSlider;
  infoBlocks: InfoBlock[];
  festivalName?: string;
  favicon?: string;
  legal?: LegalLink[];
  highlights: Highlight[];
  highlightsTitle?: string;
  countdown?: CountdownConfig;
  seo?: SEO;
  info?: InfoBlock[];
  gtm?: GTM;
  utmParams?: UTMParams;
  fontFamily?: {
    name: string;
    weights: string;
  };
  social?: {
    label?: string;
    links?: SocialLink[];
    socialLinks?: SocialLink[];
  };
};