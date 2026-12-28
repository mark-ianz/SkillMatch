"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { toast } from "sonner";
import { Clock } from "lucide-react";

const STATUS_PENDING = 2;

export default function PendingApprovalReminder() {
  const { data: session, update: updateSession } = useSession();
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(false);

  const status_id = session?.user?.status_id;
  const isPending = status_id === STATUS_PENDING;

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Refresh session when page becomes visible (tab focus)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        updateSession();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [updateSession]);

  // Periodically check session every 30 seconds if pending
  useEffect(() => {
    if (!isPending) return;

    const interval = setInterval(() => {
      updateSession();
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, [isPending, updateSession]);

  useEffect(() => {
    // Only show if user is in pending approval status
    if (!isPending) return;

    // Don't show on auth pages
    if (pathname?.startsWith("/signin") || pathname?.startsWith("/signup"))
      return;

    // Don't show on onboarding pages
    if (pathname?.startsWith("/onboarding")) return;

    // Show persistent toast on every render/navigation
    toast(
      <div className="flex items-start gap-2 sm:gap-3">
        <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-xs sm:text-sm">Account Pending Approval</p>
          <p className="text-xs text-gray-600 mt-0.5 sm:mt-1 line-clamp-2 sm:line-clamp-none">
            Your account is under review. This usually takes 1-2 business days.
          </p>
        </div>
      </div>,
      {
        duration: Infinity, // Persistent toast
        position: isMobile ? "bottom-center" : "bottom-right",
        dismissible: true,
        id: "pending-approval-reminder", // Unique ID to prevent duplicates
        className: "max-w-[calc(100vw-2rem)] sm:max-w-md",
      }
    );
  }, [isPending, pathname, isMobile]);

  return null; // This component doesn't render anything
}
