"use server";

import { cookies } from "next/headers";

import { defaultLocale, isValidLocale, Locale, locales } from "@/i18n/config";

/**
 * Set the locale in a cookie
 */
export async function setLocale(locale: Locale): Promise<void> {
  if (!locales.includes(locale)) {
    throw new Error(`Invalid locale: ${locale}`);
  }

  const store = await cookies();
  store.set("locale", locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365, // 1 year
    sameSite: "lax",
  });
}

/**
 * Get the current locale from cookie
 */
export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  const locale = store.get("locale")?.value;

  if (locale && isValidLocale(locale)) {
    return locale;
  }

  return defaultLocale;
}
