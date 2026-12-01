"use client";

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, Calendar, ClipboardList, PartyPopper } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useEffect, useState } from "react";
import type { Notification } from "@/types/notification.types";

const formatTime = (dateString: string) => {
  try {
    return formatDistanceToNow(new Date(dateString), { addSuffix: true });
  } catch {
    return "recently";
  }
};

function NotificationIcon({ type }: { type: string }) {
  const iconClass = "h-6 w-6 text-skillmatch-primary-green";
  switch (type) {
    case "application_status_update":
      return <ClipboardList className={iconClass} />;
    case "interview_scheduled":
      return <Calendar className={iconClass} />;
    case "offer_sent":
      return <PartyPopper className={iconClass} />;
    default:
      return <Bell className={iconClass} />;
  }
}

/** One notification row, as shown on the applicant notifications page. */
export function NotificationCard({
  notification,
  onClick,
}: {
  notification: Notification;
  onClick?: (notification: Notification) => void;
}) {
  const [relativeTime, setRelativeTime] = useState("Recently");

  useEffect(() => {
    setRelativeTime(formatTime(notification.created_at));
  }, [notification.created_at]);

  return (
    <Card
      className={`cursor-pointer transition-all hover:shadow-md ${
        !notification.is_read
          ? "border-l-4 border-l-skillmatch-primary-green bg-green-50/30"
          : ""
      }`}
      onClick={() => onClick?.(notification)}
    >
      <CardHeader className="pb-3">
        <div className="flex min-w-0 flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <div className="flex min-w-0 flex-1 items-start gap-3">
            <div className="mt-1">
              <NotificationIcon type={notification.type} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="mb-1 flex min-w-0 flex-wrap items-center gap-2">
                <CardTitle className="text-base">{notification.title}</CardTitle>
                {!notification.is_read && (
                  <Badge variant="default" className="bg-signal text-ink text-xs">
                    New
                  </Badge>
                )}
              </div>
              <CardDescription className="text-sm">{notification.message}</CardDescription>
            </div>
          </div>
          <span className="max-w-full text-xs text-muted-foreground sm:whitespace-nowrap">
            {relativeTime}
          </span>
        </div>
      </CardHeader>
    </Card>
  );
}
