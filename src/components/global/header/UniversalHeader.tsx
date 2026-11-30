import React from "react";
import DynamicLogo from "../DynamicLogo";
import NavigationMenuUniversal from "./NavigationMenuUniversal";
import HeaderActions from "./HeaderActions";
import { Roles } from "@/types/role.types";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "@/components/ledger/ThemeToggle";

/**
 * Site header (direction A): a fixed ink bar in both themes (a dark token
 * scope), height var(--header-h). `data-site-header` lets pinned scroll
 * scenes offset their start by its height.
 */
export default async function UniversalHeader({ role }: { role?: Roles }) {
  return (
    <header
      data-site-header
      data-theme="dark"
      className="sticky top-0 z-50 border-b border-bone/12 bg-ink text-bone"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-8">
        <div className="flex h-[var(--header-h)] items-center justify-between gap-3">
          <DynamicLogo role={role} />

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3">
            <NavigationMenuUniversal />
            <ThemeToggle />
            <HeaderActions />
          </div>

          {/* Mobile Menu */}
          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
