import './Layout.css';
import { ReactNode } from 'react';
import { HelmetProvider } from 'react-helmet-async';

type LayoutProps = {
  children: ReactNode;
  config: any; // podés tiparlo mejor si tenés un tipo definido
};

export function Layout({ children, config }: LayoutProps) {
  const seo = config?.seo || {};
  const gtmId = config?.gtm?.id;

  return (
    <>
      {/* SEO HEAD TAGS */}
      <HelmetProvider>
        {seo.title && <title>{seo.title}</title>}
        {seo.description && (
          <meta name="description" content={seo.description} />
        )}
        {seo.image && (
          <meta property="og:image" content={seo.image} />
        )}
        {seo.title && (
          <meta property="og:title" content={seo.title} />
        )}
        {seo.description && (
          <meta property="og:description" content={seo.description} />
        )}
        {seo.themeColor && (
          <meta name="theme-color" content={seo.themeColor} />
        )}
        {seo.robots && (
          <meta name="robots" content={seo.robots} />
        )}
        {seo.canonicalUrl && (
          <link rel="canonical" href={seo.canonicalUrl} />
        )}
      </HelmetProvider>

      {/* Google Tag Manager */}
      {gtmId && (
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');
            `,
          }}
        />
      )}

      <div className="layout">
        {children}
      </div>
    </>
  );
}