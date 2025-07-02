// ---------------------------------------------
// AppRouter.tsx
// 🚏 Defines all top-level routes in the app.
// Maps each /festival/lang path (e.g., /trnsmt/en) to its corresponding landing.
// Redirects "/" to /template or any default festival page.
// Keeps routing logic centralized.
// ---------------------------------------------


import { Routes, Route, Navigate } from 'react-router-dom';

import GeneralApp from './GeneralApp';
import Template from "./festivals/template/App";
import Hospitality from "./hospitality/en/App";
// import more festivals as needed

export default function AppRouter() {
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
