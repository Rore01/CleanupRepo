import { browser } from '$app/environment';
import { register, init, t, waitLocale, locale } from 'svelte-i18n';

// Register locales
export function setupI18n(initial: 'en' | 'sv' = 'en', fallback: 'en' | 'sv' = 'en') {
  if (!browser) return;

  register('en', () => import('./en.json'));
  register('sv', () => import('./sv.json'));

  init({
    fallbackLocale: fallback,
    initialLocale: initial
  });
}

// Wait until translations are loaded
export async function waitTranslations() {
  if (!browser) return;
  await waitLocale();
}
export function setLanguage(lang: 'en' | 'sv') {
  locale.set(lang);
}

// Expose translation function
export { t, locale };
