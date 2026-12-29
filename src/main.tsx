import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { ItineraryProvider } from './lib/itineraryData';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ItineraryProvider>
      <App />
    </ItineraryProvider>
  </StrictMode>,
);
