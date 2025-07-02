// ---------------------------------------------
// main.tsx
// 🏁 Entry point of the React application.
// Mounts the root React tree, wraps it with BrowserRouter and StrictMode.
// Delegates routing logic to AppRouter.
// ---------------------------------------------

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import AppRouter from './AppRouter';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  </StrictMode>
);
