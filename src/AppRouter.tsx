import { Routes, Route, Navigate } from "react-router-dom";

import GeneralApp from "./GeneralApp";
import Template from "./festivals/template/en/App";
import Hospitality from "./festivals/hospitality/en/App";
import HospitalityTermsConditions from "./festivals/hospitality/en/TermsConditions";
import HospitalityPrivacyPolicy from "./festivals/hospitality/en/PrivacyPolicy";
import HospitalityWeekender from "./festivals/hospitalityweekender/en/App";
import Boomtown from "./festivals/boomtown/App";
// import more festivals as needed

export default function AppRouter() {
  const isDevelopment = process.env.NODE_ENV === "development";
  const siteName = process.env.SITE_NAME;

  // If a specific site is requested, return only that site
  if (siteName) {
    switch (siteName) {
      case "hospitality":
        return (
          <Routes>
            <Route path="/terms" element={<HospitalityTermsConditions />} />
            <Route path="/privacy" element={<HospitalityPrivacyPolicy />} />
            <Route path="/" element={<Hospitality />} />
            <Route path="/*" element={<Hospitality />} />
          </Routes>
        );
      case "boomtown":
        return (
          <Routes>
            <Route path="/*" element={<Boomtown />} />
          </Routes>
        );
      case "template":
        return (
          <Routes>
            <Route path="/*" element={<Template />} />
          </Routes>
        );
      case "hospitalityweekender":
        return (
          <Routes>
            <Route path="/*" element={<HospitalityWeekender />} />
          </Routes>
        );
      default:
        if (!isDevelopment) {
          console.error(`Unknown site: ${siteName}`);
          throw new Error("Site not found");
        }
    }
  }

  // Default multi-site router for development or when no specific site is set
  return (
    <Routes>
      <Route path="/" element={<GeneralApp />} />
      <Route path="/template/*" element={<Template />} />
      <Route path="/hospitality/terms" element={<HospitalityTermsConditions />} />
      <Route path="/hospitality/privacy" element={<HospitalityPrivacyPolicy />} />
      <Route path="/hospitality" element={<Hospitality />} />
      <Route path="/hospitality/*" element={<Hospitality />} />
      <Route path="/hospitalityweekender/*" element={<HospitalityWeekender />} />
      <Route path="/boomtown/*" element={<Boomtown />} /> 
      {/* More routes if needed */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
