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
};

export function Layout({ children, config }: LayoutProps) {
  const gtmId = config?.gtm?.id;

  return (
    <CookieConsentProvider> 
    <HelmetProvider>
      <Helmet>
          <script>
            {`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');
            `}
          </script>
          {config?.fontFamily?.name && (
            <link
              rel="stylesheet"
              href={`https://fonts.googleapis.com/css2?family=${config.fontFamily.name.replace(/ /g, '+')}:wght@${config.fontFamily.weights || '400;600;700'}&display=swap`}
            />
          )}
          {/* Accessibility meta tags */}
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <meta name="theme-color" content="#FBAF00" />
          <meta name="color-scheme" content="light dark" />
        </Helmet>
        <div
          className="layout"
          id="app-layout"
          style={{
            ['--font-family-body' as string]: `'${config.fontFamily?.name}', sans-serif`
          }}
          role="application"
          aria-label={`${config.festivalName || 'Festival'} Application`}
        >
          {/* Skip to main content link for screen readers */}
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          
          {/* Skip to navigation link */}
          <a href="#main-navigation" className="skip-link">
            Skip to navigation
          </a>

          {/* Main content wrapper with proper landmark */}
          <main 
            id="main-content" 
            className="main"
            role="main"
            aria-label="Main content"
            tabIndex={-1}
          >
            {children}
          </main>

          {/* TODO: Add a specific privacy policy url to the config */}
          <CookieConsentBanner privacyPolicyUrl={config.legal?.[0]?.url} />
        </div>
    </HelmetProvider>
    </CookieConsentProvider>
  );
}