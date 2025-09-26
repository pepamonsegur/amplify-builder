export type Accommodation = {
  title: string;
  subhead?: string;
  image: string;
  distance?: string;
  price?: string;
  url?: string;
  description?: string;
};

export type Ticket = {
  id?: number | string;
  name?: string;
  title: string;
  price: string;
  oldTitle?: string;
  oldPrice?: string;
  cta: string;
  tooltip?: string;
  payment?: string;
  description?: string;
  descriptionExtra?: string;
  url?: string;
};

export type InfoBlock = {
  title: string;
  content: string;
};

export type SocialLink = {
  platform: 'facebook' | 'instagram' | 'twitter' | 'x' | 'youtube' | 'tiktok' | 'telegram' | 'soundcloud' | 'spotify';
  url: string;
};
