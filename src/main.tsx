import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// the brand typeface as a variable font: every weight from one file, embedded in the export
import '@fontsource-variable/inter/wght.css';
import App from './App';
import { LocaleProvider } from './i18n';
import './brand/theme.css';
import './styles.css';
import './kit/kit.css';
import './print.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LocaleProvider>
      <App />
    </LocaleProvider>
  </StrictMode>
);
