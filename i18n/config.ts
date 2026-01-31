/**
 * i18n configuration
 * @description Centralized locale configuration for the application
 */

export const locales = ["zh", "en"] as const;
export const defaultLocale = "zh" as const;

export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  zh: "中文",
  en: "English",
};

/**
 * Check if a string is a valid locale
 */
export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}
