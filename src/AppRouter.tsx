import { Routes, Route, Navigate } from "react-router-dom";

import GeneralApp from "./GeneralApp";
import TrnsmtApp from "./festivals/trnsmt/App";
import TrnsmtEn from "./festivals/trnsmt/en/App";
import TrnsmtEs from "./festivals/trnsmt/es/App";

export default function AppRouter() {
  const isDevelopment = process.env.NODE_ENV === "development";
  const siteName = process.env.SITE_NAME;

  if (siteName === "trnsmt") {
    return (
      <Routes>
        <Route path="/*" element={<TrnsmtApp />} />
      </Routes>
    );
  }

  if (!isDevelopment) {
    throw new Error("Site not found");
  }

  return (
    <Routes>
      <Route path="/" element={<GeneralApp />} />
      <Route path="/trnsmt/*" element={<TrnsmtApp />} />
      <Route path="/trnsmt/en" element={<TrnsmtEn />} />
      <Route path="/trnsmt/es" element={<TrnsmtEs />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
