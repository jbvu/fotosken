import { persistentAtom } from '@nanostores/persistent';

export type Language = 'sv' | 'en';

/**
 * Language store with localStorage persistence.
 *
 * Defaults to Swedish ('sv'), but detects browser language on first visit.
 * Persists preference across page reloads and syncs across tabs.
 *
 * SSR-safe: Returns 'sv' during server-side rendering.
 */
export const $language = persistentAtom<Language>(
  'language',
  // Initial value function only runs when no stored preference exists
  typeof window === 'undefined'
    ? 'sv' // SSR context: default to Swedish
    : (() => {
        // Check localStorage first
        const stored = localStorage.getItem('language');
        if (stored === 'sv' || stored === 'en') {
          return stored;
        }

        // No stored preference: detect browser language
        const browserLang = navigator.language.toLowerCase();
        return browserLang.startsWith('en') ? 'en' : 'sv';
      })(),
  {
    listen: true, // Enable cross-tab sync
  }
);
