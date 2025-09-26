import { Button } from "@/design-system";
import { Icon } from "../design-system/Icons";
import { useCookieConsent } from "./useCookieConsent";
import type { CookiePreferences } from "./CookieConsentTypes";
import './CookieConsent.css';
import { Button } from "../design-system";


export default function CookieConsentBanner({ privacyPolicyUrl }: { privacyPolicyUrl?: string }) {
  const {
    preferences,
    setPreferences,
    visible,
    showSettings,
    setShowSettings,
    acceptAll,
    rejectAll,
    savePreferences,
    setVisible,
  } = useCookieConsent();

  // Show the component when either the banner is visible OR settings are being shown
  if (!visible && !showSettings) return null;

  const toggle = (key: keyof CookiePreferences) => {
    if (key === "essential") return;
    setPreferences({ ...preferences, [key]: !preferences[key] });
  };

  return (
    <>
      {!showSettings && (
        <div 
          className="cookie-banner"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-banner-title"
          aria-describedby="cookie-banner-description"
        >
          <button
            className="cookie-close"
            onClick={() => setVisible(false)}
            aria-label="Close cookie banner"
            aria-describedby="cookie-banner-title"
          >
            <Icon name="X" size={32} strokeWidth={2} aria-hidden="true" />
            <span className="sr-only">Close</span>
          </button>
          <h3 
            className="cookie-title"
            id="cookie-banner-title"
          >
            COOKIES
          </h3>
          <p 
            className="cookie-description"
            id="cookie-banner-description"
          >
            We use cookies to ensure our website functions properly, to collect statistics, and to show you relevant content.
            You can choose which cookies you allow. More info in our{" "}
            <a 
              href={privacyPolicyUrl || "/privacy"} 
              target="_blank" 
              className="cookie-link"
              aria-label="Privacy policy - opens in new tab"
              rel="noopener noreferrer"
            >
              privacy policy
            </a>.
          </p>
          <div className="spacer-md" />
          <div 
            className="cookie-actions"
            role="group"
            aria-label="Cookie consent actions"
          >
            <Button
              className="cookie-action-button"
              variant="secondary"
              onClick={() => setShowSettings(true)}
              aria-label="Open cookie settings"
            >
              Settings
            </Button>
            <Button
              className="cookie-action-button"
              variant="primary"
              onClick={acceptAll}
              aria-label="Accept all cookies"
            >
              Yes, let's do it
            </Button>
          </div>
        </div>
      )}

      {showSettings && (
        <div 
          className="cookie-preferences" 
          fs-cc-show="true"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-settings-title"
          aria-describedby="cookie-settings-description"
        >
          <button
            className="cookie-close"
            onClick={() => setShowSettings(false)}
            aria-label="Back to cookie banner"
            aria-describedby="cookie-settings-title"
          >
            <Icon name="X" size={24} strokeWidth={2} aria-hidden="true" />
            <span className="sr-only">Back</span>
          </button>
          <h3 
            className="cookie-title"
            id="cookie-settings-title"
          >
            COOKIE SETTINGS
          </h3>

          <div 
            className="cookie-option-group"
            role="group"
            aria-labelledby="cookie-settings-title"
            aria-describedby="cookie-settings-description"
          >
            <p 
              id="cookie-settings-description"
              className="sr-only"
            >
              Configure your cookie preferences. Essential cookies are always enabled and cannot be disabled.
            </p>
            {Object.entries(preferences).map(([key, value]) => {
              const typedKey = key as keyof CookiePreferences;
              const cookieDescriptions = {
                marketing: "Used for targeted advertising.",
                analytics: "Measures usage and improves your experience.",
                personalization: "Remembers your preferences and provides enhanced features.",
                essential: "Always active. Necessary for the site to function.",
              };
              
              return (
                <div 
                  className="cookie-option" 
                  key={key}
                  role="group"
                  aria-labelledby={`cookie-option-${key}`}
                >
                  <label className="cookie-option-label">
                    <input
                      type="checkbox"
                      checked={value}
                      disabled={typedKey === "essential"}
                      onChange={() => toggle(typedKey)}
                      aria-describedby={`cookie-description-${key}`}
                      aria-label={`${typedKey.charAt(0).toUpperCase() + typedKey.slice(1)} cookies`}
                    />
                    <span>
                      <strong id={`cookie-option-${key}`}>
                        {typedKey.charAt(0).toUpperCase() + typedKey.slice(1)}
                      </strong>
                      <br />
                      <span 
                        className="cookie-small"
                        id={`cookie-description-${key}`}
                      >
                        {cookieDescriptions[typedKey]}
                      </span>
                    </span>
                  </label>
                </div>
              );
            })}

            <div className="spacer-md" />

            <div 
              className="cookie-actions"
              role="group"
              aria-label="Cookie preference actions"
            >
              <Button 
                className="cookie-action-button" 
                variant="secondary" 
                onClick={rejectAll}
                aria-label="Reject all non-essential cookies"
              >
                Reject all
              </Button>
              <Button 
                className="cookie-action-button" 
                variant="primary" 
                onClick={acceptAll}
                aria-label="Accept all cookies"
              >
                Accept all
              </Button>
            </div>
          </div>

          <div className="spacer-md" />

          <div 
            className="cookie-actions"
            role="group"
            aria-label="Save cookie preferences"
          >
            <Button
              className="cookie-action-button"
              variant="secondary"
              onClick={savePreferences}
              aria-label="Save current cookie preferences"
            >
              Save preferences
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
