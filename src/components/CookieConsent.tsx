import { useEffect, useState } from 'react';
import './CookieConsent.css';
import { Icon } from '@/design-system/Icons';
import { Button } from '@/design-system';


declare global {
  interface Window {
    fsAttributes?: unknown[];
  }
}

export default function CookieConsentBanner() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.body.setAttribute('fs-cc-mode', 'opt-in');
  
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@finsweet/cookie-consent@1/fs-cc.js';
    script.async = true;

    interface FsCookieConsent {
      on: (event: 'accept' | 'save', callback: () => void) => void;
    }
  
    script.onload = () => {
      if (typeof window !== 'undefined') {
        window.fsAttributes = window.fsAttributes || [];
      }
      window.fsAttributes?.push([
        'cookie-consent',
        (fscc: unknown) => {
          const consent = fscc as FsCookieConsent;
          console.log('✅ Finsweet Cookie Consent initialized:', consent);
        
          consent.on('accept', () => console.log('🍪 Accepted'));
          consent.on('save', () => console.log('💾 Preferences saved'));
        }
      ]);
    };
  
    document.body.appendChild(script);
  
    return () => {
      document.body.removeAttribute('fs-cc-mode');
      document.body.removeChild(script);
    };
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Main Consent Banner */}
      <div fs-cc="banner" className="cookie-banner">
        {/* Close for banner */}
        <button fs-cc="close" className="cookie-close" aria-label="Close banner">
            <Icon name="x" size={32} strokeWidth={2} />
        </button>
        <h3 className="cookie-title">COOKIES</h3>
        <p className="cookie-description">
          We use cookies to ensure our website functions properly, to collect statistics, and to show you relevant content.
          You can choose which cookies you allow. More info in our{' '}
          <a href="/privacy" target="_blank" className="cookie-link">privacy policy</a>.
        </p>

        <div className="spacer-md"></div>
        
        <div className="cookie-actions">
            <Button className="cookie-action-button" fs-cc="open-preferences" variant="secondary">
                Settings
            </Button>
            <Button className="cookie-action-button" fs-cc="accept" variant="primary">
                Yes, let’s do it
            </Button>
        </div>
      </div>

      {/* Preferences Panel */}
      <div fs-cc="preferences" className="cookie-preferences">
       {/* Close for preferences */}
        <button fs-cc="close" className="cookie-close" aria-label="Close preferences">
            <Icon name="x" size={32} strokeWidth={2} />
        </button>
        <h3 className="cookie-title">COOKIE SETTINGS</h3>


        <div className="cookie-option-group"> 
            <div className="cookie-option">
                <label>
                    <input type="checkbox" fs-cc-checkbox="marketing" />
                    <span>
                        <strong>Marketing</strong><br />
                        <span className="cookie-small">Used for targeted advertising.</span>
                    </span>
                </label>
            </div>

            <div className="cookie-option">
                <label>
                    <input type="checkbox" fs-cc-checkbox="essential" />
                    <span>
                        <strong>Essentials</strong><br />
                        <span className="cookie-small">Always active. Necessary for the site to function. Always on.</span>
                    </span>
                </label>
            </div>

            <div className="cookie-option">
                <label>
                    <input type="checkbox" fs-cc-checkbox="personalization" />
                    <span>
                        <strong>Personalization</strong><br />
                        <span className="cookie-small">Remembers your preferences and provides enhanced features.</span>
                    </span>
                </label>
            </div>

            <div className="cookie-option">
                <label>
                    <input type="checkbox" fs-cc-checkbox="analytics" />
                    <span>
                        <strong>Analytics</strong><br />
                        <span className="cookie-small">Measures usage and improves your experience.</span>
                    </span>
                </label>
            </div>

            <div className="spacer-md"></div>

            <div className="cookie-actions">
                <Button className="cookie-action-button" fs-cc="deny" variant="secondary">
                    Reject all
                </Button>
                <Button className="cookie-action-button" fs-cc="accept" variant="primary">
                    Accept all
                </Button>
            </div>
        </div>
        <div className="cookie-actions">
            <Button className="cookie-action-button" fs-cc="save" variant="secondary">
                Save preferences
            </Button>
        </div>
      </div>
    </>
  );
}