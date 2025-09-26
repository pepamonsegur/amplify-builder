import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { COOKIE_KEY, defaultPreferences, type CookiePreferences } from "./CookieConsentTypes";
import { CookieConsentContext } from "./CookieConsentContext";

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<CookiePreferences>(defaultPreferences);
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);


  useEffect(() => {
    const saved = localStorage.getItem(COOKIE_KEY);
  
    let restored: CookiePreferences = defaultPreferences;
  
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        restored = { ...defaultPreferences, ...parsed };
      } catch (e) {
        console.warn("⚠️ Failed to parse saved cookie preferences", e);
      }
    } else {
      setVisible(true);
    }
  
    setPreferences(restored);
  
    const payload = {
      event: "cookie_consent_update",
      consent: {
        preferences: {
          marketing: restored.marketing,
          analytics: restored.analytics,
          personalization: restored.personalization,
          essential: restored.essential,
        },
      },
    };
  
  
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
  }, []);

  const internalSavePreferences = (prefs: CookiePreferences) => {
    localStorage.setItem(COOKIE_KEY, JSON.stringify(prefs));
    setPreferences(prefs);
    setVisible(false);
    setShowSettings(false);
  
    const payload = {
      event: "cookie_consent_update",
      consent: {
        preferences: {
          marketing: prefs.marketing,
          analytics: prefs.analytics,
          personalization: prefs.personalization,
          essential: prefs.essential,
        },
      },
    };
  
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
  };

  const savePreferences = () => {
    internalSavePreferences(preferences);
  };

  const acceptAll = () => {
    const updatedPrefs = {
      marketing: true,
      analytics: true,
      personalization: true,
      essential: true,
    };
    setPreferences(updatedPrefs);
    internalSavePreferences(updatedPrefs);
  };
  
  const rejectAll = () => {
    const updatedPrefs = {
      marketing: false,
      analytics: false,
      personalization: false,
      essential: true,
    };
    setPreferences(updatedPrefs);
    internalSavePreferences(updatedPrefs);
  };

  return (
    <CookieConsentContext.Provider
      value={{
        preferences,
        setPreferences,
        visible,
        setVisible,
        showSettings,
        setShowSettings,
        acceptAll,
        rejectAll,
        savePreferences,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
}