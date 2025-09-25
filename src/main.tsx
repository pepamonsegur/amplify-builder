import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Import Builder configuration to register components
import './builder.config';
import './builder-components';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
