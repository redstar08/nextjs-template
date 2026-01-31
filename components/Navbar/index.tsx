"use client";

import { Navbar as HeroNavbar, NavbarBrand, NavbarContent, NavbarItem } from "@heroui/react";
import { useTranslations } from "next-intl";

import { LocaleSwitcher } from "../LocaleSwitcher";
import { ThemeSwitcher } from "../ThemeSwitcher";

export function Navbar() {
  const t = useTranslations("Navbar");

  return (
    <HeroNavbar isBordered isBlurred maxWidth="full" position="sticky" className="top-0 z-50">
      <NavbarBrand>
        <p className="text-inherit font-bold">{t("brand")}</p>
      </NavbarBrand>

      <NavbarContent justify="end">
        <NavbarItem>
          <LocaleSwitcher />
        </NavbarItem>
        <NavbarItem>
          <ThemeSwitcher />
        </NavbarItem>
      </NavbarContent>
    </HeroNavbar>
  );
}
