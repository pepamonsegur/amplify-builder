import './Layout.css';
import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';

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
        {seo.title && <title>{seo.title}</title>}
        {seo.description && <meta name="description" content={seo.description} />}
        {seo.image && <meta property="og:image" content={seo.image} />}
        {seo.title && <meta property="og:title" content={seo.title} />}
        {seo.description && <meta property="og:description" content={seo.description} />}
        {seo.themeColor && <meta name="theme-color" content={seo.themeColor} />}
        {seo.robots && <meta name="robots" content={seo.robots} />}
        {seo.canonicalUrl && <link rel="canonical" href={seo.canonicalUrl} />}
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