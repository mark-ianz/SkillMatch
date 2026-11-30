"use client";

import React, { useState } from "react";
import { Menu, Home, Search, Briefcase, Building2, FileText, Bell, Info, Users, Rss, ClipboardList, Settings, Sparkles, Bookmark, LogOut, Clock, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import { cn, getRoleName } from "@/lib/utils";
import { useNotifications } from "@/hooks/query/useNotifications";
import { useHeaderProfile } from "@/hooks/query/useProfile";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LogoSkillMatch from "@/components/global/LogoSkillMatch";
import ThemeToggle from "@/components/ledger/ThemeToggle";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const role_id = session?.user?.role_id;
  const status_id = session?.user?.status_id;
  const role = getRoleName(role_id);
  const isActive = status_id === 1 || role_id === 2;
  // signed-out visitors have no notifications to poll
  const { data: notifications = [] } = useNotifications(20, Boolean(session?.user));
  const unreadCount = notifications.filter((n) => !n.is_read).length;

  // Get profile data for authenticated users
  const profileType = role === "Applicant" ? "applicant" : role === "Company" ? "company" : null;
  const { data: profile } = useHeaderProfile(profileType);

  // Determine user type based on current path
  const isCompanyPath = pathname?.startsWith("/company");
  const userType = isCompanyPath ? "company" : "applicant";

  // Hide menu if user is in onboarding (not active)
  const showNavigation = !role_id || isActive;

  const isApplicant = role === "Applicant";
  const isCompany = role === "Company";

  const handleLinkClick = () => {
    setOpen(false);
  };

  const NavLink = ({ href, icon: Icon, children, indent = false }: { href: string; icon: React.ElementType; children: React.ReactNode; indent?: boolean }) => (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg transition-all",
        "hover:bg-accent hover:text-accent-foreground",
        pathname === href && "bg-accent text-accent-foreground",
        indent && "ml-4"
      )}
      onClick={handleLinkClick}
    >
      <Icon className="h-4 w-4 text-muted-foreground" />
      {children}
    </Link>
  );

  const SectionLabel = ({ children }: { children: React.ReactNode }) => (
    <div className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-2">
      {children}
    </div>
  );

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] sm:w-[340px] p-0 flex flex-col">
        {/* Header with Logo */}
        <div className="p-4 border-b border-border">
          <SheetHeader className="text-left">
            <div className="flex items-center gap-3">
              <LogoSkillMatch className="[&_svg]:size-8 [&>span]:text-[1.35rem]" />
              <SheetTitle className="sr-only">SkillMatch menu</SheetTitle>
            </div>
          </SheetHeader>
        </div>

        {/* Scrollable Navigation */}
        <div className="flex-1 overflow-y-auto py-4 px-2">
          {/* Show pending status message when user is logged in but not active */}
          {role_id && !isActive && (
            <div className="flex flex-col items-center justify-center h-full px-4 text-center">
              <div className={cn(
                "w-16 h-16 rounded-full flex items-center justify-center mb-4",
                isCompany ? "bg-skillmatch-primary-blue/10" : "bg-skillmatch-primary-green/10"
              )}>
                <Clock className={cn(
                  "w-8 h-8",
                  isCompany ? "text-skillmatch-primary-blue" : "text-skillmatch-primary-green"
                )} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Account Pending</h3>
              <p className="text-sm text-muted-foreground">
                Your account is currently under review. You&apos;ll have full access once approved.
              </p>
            </div>
          )}
          
          {showNavigation && (
            <nav className="space-y-1">
              {/* Unauthenticated Navigation */}
              {!role_id && (
                <>
                  <NavLink href={isCompanyPath ? "/company" : "/"} icon={Home}>
                    Home
                  </NavLink>
                  {!isCompanyPath && (
                    <>
                      <SectionLabel>Explore</SectionLabel>
                      <NavLink href="/explore/job-postings" icon={Search} indent>
                        Browse Jobs
                      </NavLink>
                      <NavLink href="/explore/companies" icon={Building2} indent>
                        Companies
                      </NavLink>
                    </>
                  )}
                  <NavLink href="/about" icon={Info}>
                    About
                  </NavLink>
                  <NavLink href="/faqs" icon={HelpCircle}>
                    FAQs
                  </NavLink>
                  {isCompanyPath && (
                    <NavLink href="/company#benefits" icon={Sparkles}>
                      Benefits
                    </NavLink>
                  )}
                  <NavLink href={isCompanyPath ? "/company#how-it-works" : "/#match"} icon={Info}>
                    How It Works
                  </NavLink>
                  <NavLink href={isCompanyPath ? "/" : "/company"} icon={Users}>
                    For {isCompanyPath ? "Applicants" : "Companies"}
                  </NavLink>
                  <NavLink href="/contact" icon={FileText}>
                    Contact Us
                  </NavLink>
                </>
              )}

              {/* Applicant Navigation */}
              {isApplicant && (
                <>
                  <NavLink href="/feed" icon={Rss}>
                    Feed
                  </NavLink>
                  <SectionLabel>Explore</SectionLabel>
                  <NavLink href="/explore/job-postings" icon={Search} indent>
                    Browse Jobs
                  </NavLink>
                  <NavLink href="/explore/companies" icon={Building2} indent>
                    Companies
                  </NavLink>
                  <SectionLabel>My Activity</SectionLabel>
                  <NavLink href="/applicant/application-tracker" icon={ClipboardList} indent>
                    Applications
                  </NavLink>
                  <NavLink href="/applicant/saved" icon={Bookmark} indent>
                    Saved Jobs
                  </NavLink>
                  <Link
                    href="/applicant/notifications"
                    className={cn(
                      "flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg transition-all ml-4",
                      "hover:bg-accent hover:text-accent-foreground",
                      pathname === "/applicant/notifications" && "bg-accent text-accent-foreground"
                    )}
                    onClick={handleLinkClick}
                  >
                    <Bell className="h-4 w-4 text-muted-foreground" />
                    Notifications
                    {unreadCount > 0 && (
                      <Badge variant="destructive" className="ml-auto h-5 min-w-5 rounded-full px-1.5 flex items-center justify-center text-xs">
                        {unreadCount > 9 ? "9+" : unreadCount}
                      </Badge>
                    )}
                  </Link>
                  <NavLink href="/applicant/settings" icon={Settings} indent>
                    Settings
                  </NavLink>
                </>
              )}

              {/* Company Navigation */}
              {isCompany && (
                <>
                  <NavLink href="/feed" icon={Rss}>
                    Feed
                  </NavLink>
                  <SectionLabel>Manage</SectionLabel>
                  <NavLink href="/company/job-postings" icon={Briefcase} indent>
                    Job Postings
                  </NavLink>
                  <NavLink href="/company/feed-posts" icon={FileText} indent>
                    Feed Posts
                  </NavLink>
                  <Link
                    href="/company/notifications"
                    className={cn(
                      "flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg transition-all ml-4",
                      "hover:bg-accent hover:text-accent-foreground",
                      pathname === "/company/notifications" && "bg-accent text-accent-foreground"
                    )}
                    onClick={handleLinkClick}
                  >
                    <Bell className="h-4 w-4 text-muted-foreground" />
                    Notifications
                    {unreadCount > 0 && (
                      <Badge variant="destructive" className="ml-auto h-5 min-w-5 rounded-full px-1.5 flex items-center justify-center text-xs">
                        {unreadCount > 9 ? "9+" : unreadCount}
                      </Badge>
                    )}
                  </Link>
                  <NavLink href="/company/settings" icon={Settings} indent>
                    Settings
                  </NavLink>
                </>
              )}
            </nav>
          )}
        </div>

        {/* Footer Actions */}
        <div className="border-t p-4 space-y-3">
          {status === "loading" ? (
            <div className="text-sm text-muted-foreground text-center">
              Loading...
            </div>
          ) : (
            <>
              {!role_id ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between px-1 pb-1 text-sm font-medium">
                    Theme
                    <ThemeToggle />
                  </div>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/signin?type=${userType}`} onClick={handleLinkClick}>
                      Sign in
                    </Link>
                  </Button>
                  <Button
                    asChild
                    className="w-full bg-primary text-primary-foreground transition-colors hover:bg-brand hover:text-brand-foreground"
                  >
                    <Link href={`/signup?type=${userType}`} onClick={handleLinkClick}>
                      {userType === "company" ? "Register company" : "Create account"}
                    </Link>
                  </Button>
                </div>
              ) : (
                <div className={cn(
                  "rounded-lg p-3",
                  isCompany ? "bg-skillmatch-primary-blue/5" : "bg-skillmatch-primary-green/5"
                )}>
                  {isActive ? (
                    <Link 
                      href={isCompany ? "/company/settings" : "/applicant/settings"}
                      onClick={handleLinkClick}
                      className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                    >
                      <Avatar className={cn(
                        "h-10 w-10 border-2",
                        isCompany ? "border-skillmatch-primary-blue" : "border-skillmatch-primary-green"
                      )}>
                        <AvatarImage src={profile?.avatarUrl || ""} alt={profile?.name || "User"} />
                        <AvatarFallback className={cn(
                          "text-white font-medium",
                          isCompany ? "bg-skillmatch-primary-blue" : "bg-skillmatch-primary-green"
                        )}>
                          {profile?.name?.charAt(0)?.toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{profile?.name || "User"}</p>
                        <p className="text-xs text-muted-foreground truncate">{profile?.email}</p>
                      </div>
                    </Link>
                  ) : (
                    <div className="flex items-center gap-3">
                      <Avatar className={cn(
                        "h-10 w-10 border-2",
                        isCompany ? "border-skillmatch-primary-blue" : "border-skillmatch-primary-green"
                      )}>
                        <AvatarImage src={profile?.avatarUrl || ""} alt={profile?.name || "User"} />
                        <AvatarFallback className={cn(
                          "text-white font-medium",
                          isCompany ? "bg-skillmatch-primary-blue" : "bg-skillmatch-primary-green"
                        )}>
                          {profile?.name?.charAt(0)?.toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{profile?.name || "User"}</p>
                        <p className="text-xs text-muted-foreground truncate">{profile?.email}</p>
                      </div>
                    </div>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full mt-3 text-muted-foreground hover:text-destructive"
                    onClick={() => {
                      setOpen(false);
                      signOut({ callbackUrl: "/" });
                    }}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
