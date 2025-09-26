import type { FestivalConfig } from '../types';
  

export const buildUTMString = (params?: FestivalConfig['utmParams']): string => {
  if (!params) return '';
  return Object.entries(params)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&');
};

  export const appendUTM = (url: string, utmParams?: FestivalConfig['utmParams']): string => {
    if (!url || !utmParams) return url;
  
    const utmString = buildUTMString(utmParams);
    const [base, hash] = url.split('#');
    const finalUrl = base.includes('?') ? `${base}&${utmString}` : `${base}?${utmString}`;
  
    console.log('Final UTM URL:', finalUrl);
  
    return hash ? `${finalUrl}#${hash}` : finalUrl;
  };