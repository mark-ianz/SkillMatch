"use client";

import LogoMark from "@/components/global/brand/LogoMark";
import Wordmark from "@/components/global/brand/Wordmark";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Building2,
  Briefcase,
  BarChart3,
  ShieldCheck,
  GraduationCap,
  Menu,
  MessageSquare,
} from "lucide-react";
import LogoutButton from "../common/button/LogoutButton";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import { Badge } from "@/components/ui/badge";

const navItems = [
  {
    title: "Companies",
    href: "/admin/companies",
    icon: Building2,
  },
  {
    title: "Job Postings",
    href: "/admin/job-postings",
    icon: Briefcase,
  },
  {
    title: "Applicants",
    href: "/admin/applicants",
    icon: GraduationCap,
  },
  {
    title: "Contact Messages",
    href: "/admin/contact",
    icon: MessageSquare,
    showBadge: true,
  },
  {
    title: "Analytics",
    href: "/admin/analytics",
    icon: BarChart3,
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Fetch unread contact messages count
  const { data: unreadData } = useQuery({
    queryKey: ["admin-contact-unread-count"],
    queryFn: async () => {
      const response = await api.get<{ count: number }>("/contact/unread-count");
      return response.data;
    },
    refetchInterval: 60000, // Refetch every minute
  });

  const unreadCount = unreadData?.count || 0;

  const SidebarContent = () => (
    <>
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <LogoMark className="size-7" />
          <Wordmark />
        </div>
        <p className="flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
          Admin panel
        </p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          const showBadge = 'showBadge' in item && item.showBadge && unreadCount > 0;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-pill transition-[background-color,color,transform] duration-[var(--dur-ui)] ease-out active:scale-[0.98]",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium flex-1">{item.title}</span>
              {showBadge && (
                <Badge 
                  variant={isActive ? "secondary" : "destructive"} 
                  className="h-5 min-w-5 px-1.5 text-xs"
                >
                  {unreadCount > 99 ? "99+" : unreadCount}
                </Badge>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-4">
        <LogoutButton
          className="px-4 py-3 w-full h-full text-md"
          iconClassName="ml-2"
        />
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside data-theme="dark" className="hidden md:flex w-64 border-r border-border bg-ink text-bone p-6 flex-col">
        <SidebarContent />
      </aside>

      {/* Mobile Header with Menu */}
      <div data-theme="dark" className="md:hidden fixed top-0 left-0 right-0 z-50 bg-ink text-bone border-b border-bone/15 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <LogoMark className="size-6" />
          <span className="font-semibold tracking-[-0.01em]">Admin</span>
        </div>
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" data-theme="dark" className="w-64 p-6">
            <SheetTitle className="sr-only">Admin Navigation</SheetTitle>
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Mobile spacer */}
      <div className="md:hidden h-14" />
    </>
  );
}
