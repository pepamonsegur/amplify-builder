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
    if (!saved) {
      setVisible(true);
      return;
    }

    try {
      const parsed = JSON.parse(saved);
      setPreferences({ ...defaultPreferences, ...parsed });
    } catch {
      setVisible(true);
    }
  }, []);

  const savePreferences = () => {
    localStorage.setItem(COOKIE_KEY, JSON.stringify(preferences));
    setVisible(false);
    setShowSettings(false);
  
    const payload = {
      event: "cookie_consent_update",
      consent: {
        preferences: {
          marketing: preferences.marketing,
          analytics: preferences.analytics,
          personalization: preferences.personalization,
        }
      }
    };
  
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    
  };

  const acceptAll = () => {
    setPreferences({
      marketing: true,
      analytics: true,
      personalization: true,
      essential: true,
    });
    savePreferences();
  };

  const rejectAll = () => {
    setPreferences({
      marketing: false,
      analytics: false,
      personalization: false,
      essential: true,
    });
    savePreferences();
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