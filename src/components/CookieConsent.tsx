import { Button } from "@/design-system";
import { Icon } from "@/design-system/Icons";
import { useCookieConsent } from "@/components/useCookieConsent";
import type { CookiePreferences } from "@/components/CookieConsentTypes";
import './CookieConsent.css';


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
        <div className="cookie-banner">
          <button
            className="cookie-close"
            onClick={() => setVisible(false)}
            aria-label="Close banner"
          >
            <Icon name="X" size={32} strokeWidth={2} />
          </button>
          <h3 className="cookie-title">COOKIES</h3>
          <p className="cookie-description">
            We use cookies to ensure our website functions properly, to collect statistics, and to show you relevant content.
            You can choose which cookies you allow. More info in our{" "}
            <a href={privacyPolicyUrl || "/privacy"} target="_blank" className="cookie-link">privacy policy</a>.
          </p>
          <div className="spacer-md" />
          <div className="cookie-actions">
            <Button
              className="cookie-action-button"
              variant="secondary"
              onClick={() => setShowSettings(true)}
            >
              Settings
            </Button>
            <Button
              className="cookie-action-button"
              variant="primary"
              onClick={acceptAll}
            >
              Yes, let’s do it
            </Button>
          </div>
        </div>
      )}

      {showSettings && (
        <div className="cookie-preferences" fs-cc-show="true">
          <button
            className="cookie-close"
            onClick={() => setShowSettings(false)}
            aria-label="Back to banner"
          >
            <Icon name="ChevronLeft" size={24} strokeWidth={2} />
          </button>
          <h3 className="cookie-title">COOKIE SETTINGS</h3>

          <div className="cookie-option-group">
            {Object.entries(preferences).map(([key, value]) => {
              const typedKey = key as keyof CookiePreferences;
              return (
                <div className="cookie-option" key={key}>
                  <label>
                    <input
                      type="checkbox"
                      checked={value}
                      disabled={typedKey === "essential"}
                      onChange={() => toggle(typedKey)}
                    />
                    <span>
                      <strong>{typedKey.charAt(0).toUpperCase() + typedKey.slice(1)}</strong><br />
                      <span className="cookie-small">
                        {{
                          marketing: "Used for targeted advertising.",
                          analytics: "Measures usage and improves your experience.",
                          personalization: "Remembers your preferences and provides enhanced features.",
                          essential: "Always active. Necessary for the site to function.",
                        }[typedKey]}
                      </span>
                    </span>
                  </label>
                </div>
              );
            })}

            <div className="spacer-md" />

            <div className="cookie-actions">
              <Button className="cookie-action-button" variant="secondary" onClick={rejectAll}>
                Reject all
              </Button>
              <Button className="cookie-action-button" variant="primary" onClick={acceptAll}>
                Accept all
              </Button>
            </div>
          </div>

          <div className="spacer-md" />

          <div className="cookie-actions">
            <Button
                className="cookie-action-button"
                variant="secondary"
                onClick={savePreferences} 
              >
              Save preferences
            </Button>
          </div>
        </div>
      )}
    </>
  );
}