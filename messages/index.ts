import type { Locale } from "@/i18n/config";

import en from "./en";
import zh from "./zh";

export const messages: Record<Locale, typeof zh> = {
  zh,
  en,
};

export type Messages = typeof zh;
