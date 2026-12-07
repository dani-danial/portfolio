import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { DanialOS } from './os/DanialOS';

createRoot(document.getElementById('os-root')!).render(
  <StrictMode>
    <DanialOS />
  </StrictMode>
);
