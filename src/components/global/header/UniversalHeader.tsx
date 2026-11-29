import React from "react";
import DynamicLogo from "../DynamicLogo";
import NavigationMenuUniversal from "./NavigationMenuUniversal";
import HeaderActions from "./HeaderActions";
import { Roles } from "@/types/role.types";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "@/components/ledger/ThemeToggle";

export default async function UniversalHeader({ role }: { role?: Roles }) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          <DynamicLogo role={role} />

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3">
            <NavigationMenuUniversal />
            <ThemeToggle publicOnly />
            <HeaderActions />
          </div>

          {/* Mobile Menu */}
          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle publicOnly />
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
