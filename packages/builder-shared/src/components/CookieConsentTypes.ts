export const COOKIE_KEY = "user_cookie_preferences";

export type CookiePreferences = {
  marketing: boolean;
  analytics: boolean;
  personalization: boolean;
  essential: boolean;
};

export const defaultPreferences: CookiePreferences = {
  marketing: false,
  analytics: false,
  personalization: false,
  essential: true,
};