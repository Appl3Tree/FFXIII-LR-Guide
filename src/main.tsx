import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { GuideProgressProvider } from './hooks/useGuideProgress';
import { LOCAL_STORAGE_KEY } from './lib/storage';
import App from './App';
import './index.css';

function applyInitialTheme(): void {
  if (typeof window === 'undefined') return;
  let theme: 'dark' | 'light' = 'dark';
  try {
    const mirrored = window.localStorage.getItem('ff13-lrGuide.theme');
    if (mirrored === 'light' || mirrored === 'dark') {
      theme = mirrored;
    } else {
      const candidateKeys = [`${LOCAL_STORAGE_KEY}:guest`, LOCAL_STORAGE_KEY];
      for (const key of candidateKeys) {
        const raw = window.localStorage.getItem(key);
        if (!raw) continue;
        const parsed: unknown = JSON.parse(raw);
        if (
          typeof parsed === 'object' &&
          parsed !== null &&
          'preferences' in parsed &&
          typeof parsed.preferences === 'object' &&
          parsed.preferences !== null &&
          'theme' in parsed.preferences
        ) {
          const savedTheme = parsed.preferences.theme;
          if (savedTheme === 'light' || savedTheme === 'dark') {
            theme = savedTheme;
            break;
          }
        }
      }
    }
  } catch {
    theme = 'dark';
  }

  const root = document.documentElement;
  if (theme === 'light') {
    root.classList.remove('dark');
    root.style.colorScheme = 'light';
  } else {
    root.classList.add('dark');
    root.style.colorScheme = 'dark';
  }
}

applyInitialTheme();

const rootEl = document.getElementById('root');
if (!rootEl) {
  throw new Error('Root element #root not found.');
}

createRoot(rootEl).render(
  <StrictMode>
    <GuideProgressProvider>
      <App />
    </GuideProgressProvider>
  </StrictMode>,
);
