import React from "react";
import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth";
import DynamicLogo from "../DynamicLogo";
import NavigationMenuUniversal from "./NavigationMenuUniversal";
import HeaderActions from "./HeaderActions";
import { Roles } from "@/types/role.types";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "@/components/ledger/ThemeToggle";
import { SignedOutDesktop, SignedOutMobileCta } from "./SignedOutNav";

/**
 * Site header (direction A): a fixed ink bar in both themes (a dark token
 * scope), height var(--header-h). `data-site-header` lets pinned scroll
 * scenes offset their start by its height.
 *
 * Signed out it stays minimal: wordmark | two links | Sign in + one pill
 * (mobile: wordmark, pill, menu). Theme, About, FAQs and Contact live in the
 * footer and the mobile menu. The signed-in app header is unchanged.
 */
export default async function UniversalHeader({ role }: { role?: Roles }) {
  const session = await getServerSession(authConfig);
  const signedIn = Boolean(session?.user);
  return (
    <header data-site-header data-theme="dark" className="sticky top-0 z-50 border-b border-bone/12 bg-ink text-bone">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-8">
        <div className="flex h-[var(--header-h)] items-center justify-between gap-3">
          <DynamicLogo role={role} showTag={signedIn} />

          {signedIn ? (
            <>
              <div className="hidden items-center gap-3 md:flex">
                <NavigationMenuUniversal />
                <ThemeToggle />
                <HeaderActions />
              </div>
              <div className="flex items-center gap-1 md:hidden">
                <ThemeToggle />
                <MobileMenu />
              </div>
            </>
          ) : (
            <>
              <div className="hidden md:block">
                <SignedOutDesktop />
              </div>
              <div className="flex items-center gap-1.5 md:hidden">
                <SignedOutMobileCta />
                <MobileMenu />
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
