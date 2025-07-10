import { useState, useEffect } from "react";

const COOKIE_KEY = "user_cookie_preferences";

export type CookiePreferences = {
  marketing: boolean;
  analytics: boolean;
  personalization: boolean;
  essential: boolean;
};

const defaultPreferences: CookiePreferences = {
  marketing: false,
  analytics: false,
  personalization: false,
  essential: true,
};

export function useCookieConsent() {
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
      const parsed: Partial<CookiePreferences> = JSON.parse(saved);
      const updatedPreferences = { ...defaultPreferences, ...parsed };
      setPreferences(updatedPreferences);

      const hasAccepted =
        updatedPreferences.marketing ||
        updatedPreferences.analytics ||
        updatedPreferences.personalization;

      if (!hasAccepted) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const acceptAll = () => {
    const allAccepted: CookiePreferences = {
      ...defaultPreferences,
      marketing: true,
      analytics: true,
      personalization: true,
    };
    setPreferences(allAccepted);
    localStorage.setItem(COOKIE_KEY, JSON.stringify(allAccepted));
    setVisible(false);
  };

  const rejectAll = () => {
    const none: CookiePreferences = { ...defaultPreferences };
    setPreferences(none);
    localStorage.setItem(COOKIE_KEY, JSON.stringify(none));
    setVisible(false);
  };

  const savePreferences = () => {
    localStorage.setItem(COOKIE_KEY, JSON.stringify(preferences));
    setShowSettings(false);
    setVisible(false);
  };

  return {
    preferences,
    setPreferences,
    visible,
    setVisible,
    showSettings,
    setShowSettings,
    acceptAll,
    rejectAll,
    savePreferences,
  };
} 