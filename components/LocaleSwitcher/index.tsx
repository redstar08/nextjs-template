"use client";

import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from "@heroui/react";
import { Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { Locale, localeNames, locales } from "@/i18n/config";
import { setLocale } from "@/lib/actions/locale";

export function LocaleSwitcher() {
  const currentLocale = useLocale();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const t = useTranslations("LocaleSwitcher");

  const handleLocaleChange = (newLocale: Locale) => {
    if (newLocale === currentLocale) return;

    startTransition(async () => {
      await setLocale(newLocale);
      router.refresh();
    });
  };

  return (
    <Dropdown>
      <DropdownTrigger>
        <Button isIconOnly size="sm" variant="light" isDisabled={isPending} aria-label={t("label")}>
          <Globe className="h-4 w-4" />
        </Button>
      </DropdownTrigger>
      <DropdownMenu
        aria-label={t("label")}
        selectionMode="single"
        selectedKeys={new Set([currentLocale])}
        onSelectionChange={(keys) => {
          const selected = Array.from(keys)[0] as Locale;
          handleLocaleChange(selected);
        }}
      >
        {locales.map((locale) => (
          <DropdownItem key={locale}>{localeNames[locale]}</DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
  );
}
