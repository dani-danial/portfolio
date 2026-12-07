import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { PhoneOS } from './components/PhoneOS';
import { DanialOS } from './os/DanialOS';

const params = new URLSearchParams(window.location.search);
const isPhoneMode = params.get('mode') === 'phone';

createRoot(document.getElementById('os-root')!).render(
  <StrictMode>
    {isPhoneMode ? <PhoneOS embedded /> : <DanialOS />}
  </StrictMode>
);
