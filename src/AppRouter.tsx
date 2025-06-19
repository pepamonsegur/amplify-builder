import { Routes, Route, Navigate } from 'react-router-dom';

import GeneralApp from './GeneralApp';
import TrnsmtEn from "./festivals/trnsmt/en/App";
import TrnsmtEs from "./festivals/trnsmt/es/App";
// import más festivales según necesites

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<GeneralApp />} />
      <Route path="/trnsmt/en" element={<TrnsmtEn />} />
      <Route path="/trnsmt/es" element={<TrnsmtEs />} />
      {/* Más rutas si querés */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
