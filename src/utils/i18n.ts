import { $language, type Language } from '../stores/language';

/**
 * Translation strings for all UI elements.
 *
 * Organized by section for easy maintenance.
 * Add new keys here as needed across components.
 */
export const translations = {
  nav: {
    home: {
      sv: 'Hem',
      en: 'Home',
    },
    bio: {
      sv: 'Bio',
      en: 'Bio',
    },
    music: {
      sv: 'Musik',
      en: 'Music',
    },
    gigs: {
      sv: 'Spelningar',
      en: 'Gigs',
    },
    contact: {
      sv: 'Kontakt',
      en: 'Contact',
    },
  },
  hero: {
    tagline: {
      sv: 'Indie rock från Uppsala',
      en: 'Indie rock from Uppsala',
    },
  },
  bio: {
    title: {
      sv: 'Om bandet',
      en: 'About the band',
    },
    members_title: {
      sv: 'Medlemmar',
      en: 'Members',
    },
  },
  contact: {
    title: {
      sv: 'Kontakt',
      en: 'Contact',
    },
    intro: {
      sv: 'Hör av dig',
      en: 'Get in touch',
    },
    email_label: {
      sv: 'E-post',
      en: 'Email',
    },
  },
  music: {
    title: {
      sv: 'Musik',
      en: 'Music',
    },
    intro: {
      sv: 'Lyssna på Fotoskens musik direkt här.',
      en: "Listen to Fotosken's music right here.",
    },
    play_label: {
      sv: 'Ladda Spotify-spelaren',
      en: 'Load Spotify player',
    },
    fallback: {
      sv: 'Lyssna på Spotify',
      en: 'Listen on Spotify',
    },
  },
  gigs: {
    title: {
      sv: 'Spelningar',
      en: 'Gigs',
    },
    empty: {
      sv: 'Inga kommande spelningar just nu — kontakta oss for att boka!',
      en: 'No upcoming shows right now — contact us to book!',
    },
  },
  language: {
    switch: {
      sv: 'English', // Shows "English" when in Swedish mode
      en: 'Svenska', // Shows "Svenska" when in English mode
    },
  },
} as const;

/**
 * Translation helper function.
 *
 * Usage:
 *   import { t } from '../utils/i18n';
 *   const title = t('bio.title');
 *
 * Reads current language from $language store.
 */
export function t(key: string): string {
  const lang = $language.get();
  const keys = key.split('.');

  // Navigate through nested translation object
  let value: any = translations;
  for (const k of keys) {
    value = value?.[k];
    if (value === undefined) {
      console.warn(`Translation key not found: ${key}`);
      return key;
    }
  }

  // Return translated string for current language
  return value[lang] ?? value.sv ?? key;
}
