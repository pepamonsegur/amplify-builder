export interface Ticket {
  title: string;
  price: string;
  cta: string;
  tooltip: string;
  payment: string;
  description: string;
}

export interface SocialLink {
  platform: 'instagram' | 'facebook' | 'tiktok';
  url: string;
} 