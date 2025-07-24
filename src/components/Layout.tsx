import './Layout.css';
import type { ReactNode } from 'react';   
import { Helmet, HelmetProvider } from 'react-helmet-async';
import type { FestivalConfig, SEO, GTM } from '@/types';
import CookieConsentBanner from './CookieConsent';
import { CookieConsentProvider } from "@/components/CookieConsentProvider";

type LayoutProps = {
  children: ReactNode;
  config: FestivalConfig;
  seo?: Partial<SEO>;
  gtm?: GTM;
  ogVideo?: {
    playbackId: string;
  };
};


const safeString = (val: unknown): string | undefined => {
  if (typeof val === 'string') return val;
  if (Array.isArray(val) && typeof val[0] === 'string') return val[0];
  if (
    typeof val === 'object' &&
    val !== null &&
    'url' in val &&
    typeof (val as { url: unknown }).url === 'string'
  ) {
    return (val as { url: string }).url;
  }
  return undefined;
};


export function Layout({ children, config, ogVideo }: LayoutProps) {
  const seo: NonNullable<LayoutProps["seo"]> = config?.seo ?? {};
  const gtmId = config?.gtm?.id;

  return (
    <CookieConsentProvider> 
    <HelmetProvider>
      <Helmet>
        <title>{safeString(config.hero?.festivalName ?? 'Festival')}</title>
        <meta property="og:title" content={`${safeString(config.hero?.festivalName ?? 'Festival')} 2025 - This is what it felt like`} />
        <meta property="og:description" content="One-of-a-kind recap of your festival experience. This wasn't just a festival — it was a story I got to live." />
        {config.favicon && <link rel="icon" type="image/svg+xml" href={safeString(config.favicon)} />}
        {seo.description && <meta name="description" content={safeString(seo.description)} />}
        {seo.themeColor && <meta name="theme-color" content={safeString(seo.themeColor)} />}
        {seo.robots && <meta name="robots" content={safeString(seo.robots)} />}
        {seo.canonicalUrl && <link rel="canonical" href={safeString(seo.canonicalUrl)} />}
        {seo.image && <meta property="og:image" content={safeString(seo.image)} />}
        {seo.title && <meta property="og:title" content={safeString(seo.title)} />}
        {seo.description && <meta property="og:description" content={safeString(seo.description)} />}
        {gtmId && (
          <script>
            {`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');
            `}
          </script>
        )}
          {config?.fontFamily?.name && (
            <link
              rel="stylesheet"
              href={`https://fonts.googleapis.com/css2?family=${config.fontFamily.name.replace(/ /g, '+')}:wght@${config.fontFamily.weights || '400;600;700'}&display=swap`}
            />
          )}
          {ogVideo?.playbackId && (
              <>
                <meta property="og:type" content="video.other" />
                <meta property="og:video" content={`https://stream.mux.com/${ogVideo.playbackId}.m3u8`} />
                <meta property="og:video:type" content="video/mp4" />
                <meta property="og:image" content={`https://image.mux.com/${ogVideo.playbackId}/thumbnail.jpg`} />
                <meta property="og:image:width" content="1280" />
                <meta property="og:image:height" content="720" />
                <meta property="og:site_name" content={`${safeString(config.hero?.festivalName ?? 'Festival')} Festival`} />
                <meta property="og:url" content={window.location.href} />
                <meta name="twitter:card" content="player" />
                <meta name="twitter:title" content={safeString(seo.title)} />
                <meta name="twitter:description" content={safeString(seo.description)} />
                <meta name="twitter:image" content={`https://image.mux.com/${ogVideo.playbackId}/thumbnail.jpg`} />
                <meta name="twitter:player" content={`https://stream.mux.com/${ogVideo.playbackId}.m3u8`} />
                <meta name="twitter:player:width" content="1280" />
                <meta name="twitter:player:height" content="720" />
              </>
            )}
      </Helmet>
      <div
          className="layout"
          id="app-layout"
          style={{
            ['--font-family-body' as string]: `'${config.fontFamily?.name}', sans-serif`
          }}
        >
          {children}
        </div>
        {/* TODO: Add a specific privacy policy url to the config */}
        <CookieConsentBanner privacyPolicyUrl={config.legal?.[0]?.url} />
    </HelmetProvider>
    </CookieConsentProvider>
  );
}