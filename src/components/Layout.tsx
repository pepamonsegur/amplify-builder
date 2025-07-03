import './Layout.css';
import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import type { FestivalConfig } from '../types';


type LayoutProps = {
  children: ReactNode;
  config: FestivalConfig; 
  seo?: {
    title?: string;
    description?: string;
    image?: string;
    themeColor?: string;
    robots?: string;
    canonicalUrl?: string;
  };
  gtm?: {
    id?: string;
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

export function Layout({ children, config }: LayoutProps) {
  const seo = config?.seo || {};
  const gtmId = config?.gtm?.id;

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@finsweet/cookie-consent@1/fs-cc.js';
    script.async = true;
    script.setAttribute('fs-cc-mode', 'opt-in');
    document.body.appendChild(script);
  }, []);

  return (
    <HelmetProvider>
      <Helmet>
        {seo.title && <title>{safeString(seo.title)}</title>}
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
      </Helmet>

      <div className="layout">{children}</div>
    </HelmetProvider>
  );
}