"use client";

import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from "@heroui/react";
import { Laptop, Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const themeIcons = {
  light: Sun,
  dark: Moon,
  system: Laptop,
} as const;

// Safe way to check if component is mounted (for SSR)
function useIsMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export function ThemeSwitcher() {
  const mounted = useIsMounted();
  const { theme, setTheme } = useTheme();
  const t = useTranslations("ThemeSwitcher");

  if (!mounted) {
    return (
      <Button isIconOnly size="sm" variant="light" isDisabled>
        <Sun className="h-4 w-4" />
      </Button>
    );
  }

  const currentTheme = (theme || "system") as keyof typeof themeIcons;
  const CurrentIcon = themeIcons[currentTheme] || Sun;

  return (
    <Dropdown>
      <DropdownTrigger>
        <Button isIconOnly size="sm" variant="light" aria-label={t("label")}>
          <CurrentIcon className="h-4 w-4" />
        </Button>
      </DropdownTrigger>
      <DropdownMenu
        aria-label={t("label")}
        selectionMode="single"
        selectedKeys={new Set([theme || "system"])}
        onSelectionChange={(keys) => {
          const selected = Array.from(keys)[0] as string;
          setTheme(selected);
        }}
      >
        <DropdownItem key="light" startContent={<Sun className="h-4 w-4" />}>
          {t("light")}
        </DropdownItem>
        <DropdownItem key="dark" startContent={<Moon className="h-4 w-4" />}>
          {t("dark")}
        </DropdownItem>
        <DropdownItem key="system" startContent={<Laptop className="h-4 w-4" />}>
          {t("system")}
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
