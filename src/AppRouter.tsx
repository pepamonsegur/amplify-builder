import { Routes, Route, Navigate } from 'react-router-dom';

import GeneralApp from './GeneralApp';
import Template from "./festivals/template/App";
import Hospitality from "./festivals/hospitality/en/App";
// import more festivals as needed

export default function AppRouter() {
  const isDevelopment = process.env.NODE_ENV === "development";

  if (!isDevelopment) {
    throw new Error("Site not found");
  }

  return (
    <Routes>
      <Route path="/" element={<GeneralApp />} />
      <Route path="/template" element={<Template />} />
      <Route path="/hospitality" element={<Hospitality />} />
      {/* More routes if needed */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}