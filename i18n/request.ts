import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";

import { messages } from "@/messages";

import { defaultLocale, isValidLocale, Locale } from "./config";

export default getRequestConfig(async () => {
  const store = await cookies();
  const cookieLocale = store.get("locale")?.value;

  // Validate locale from cookie, fallback to default
  const locale: Locale = cookieLocale && isValidLocale(cookieLocale) ? cookieLocale : defaultLocale;

  return {
    locale,
    messages: messages[locale],
  };
});
