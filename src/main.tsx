import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { applyThemeToDocument, getStoredTheme } from './lib/storage';
import { App } from './App';
import './index.css';

applyThemeToDocument(getStoredTheme());

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element #root was not found in index.html.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
