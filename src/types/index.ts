export type Ticket = {
  title: string;
  price: string;
  cta: string;
  tooltip?: string;
  payment?: string;
  description: string;
  descriptionextra?: string; 
};

export interface SocialLink {
  platform: 'instagram' | 'facebook' | 'tiktok';
  url: string;
} 

export type { FestivalConfig } from '../../utils/fetchAirtableConfig';

export type Artist = {
  name: string;
  genre: string;
  image: string;
};

export type ArtistSlider = {
  title: string;
  subtitle?: string;
  artists: Artist[];
};

export type AirtableHighlightRecord = {
  fields: {
    Name?: string;
    Description?: string;
    Image?: { url: string }[];
  };
};