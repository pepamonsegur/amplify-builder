import { Routes, Route, Navigate } from 'react-router-dom';
import TrnsmtEn from "./en/App";
import TrnsmtEs from "./es/App";

export default function TrnsmtApp() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/en" replace />} />
      <Route path="/en" element={<TrnsmtEn />} />
      <Route path="/es" element={<TrnsmtEs />} />
      <Route path="*" element={<Navigate to="/en" replace />} />
    </Routes>
  );
} 