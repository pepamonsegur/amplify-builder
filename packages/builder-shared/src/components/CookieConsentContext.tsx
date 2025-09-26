import { createContext } from "react";
import type { CookiePreferences } from "./CookieConsentTypes";


export type CookieConsentContextType = {
  preferences: CookiePreferences;
  setPreferences: (prefs: CookiePreferences) => void;
  visible: boolean;
  setVisible: (v: boolean) => void;
  showSettings: boolean;
  setShowSettings: (v: boolean) => void;
  acceptAll: () => void;
  rejectAll: () => void;
  savePreferences: () => void;
};

export const CookieConsentContext = createContext<CookieConsentContextType | undefined>(undefined);