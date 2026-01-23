import {
  FileText,
  UserCheck,
  Clock,
  CalendarCheck,
  CheckCircle2,
  XCircle,
  Send,
} from "lucide-react";

// Status configuration matching database IDs
export const APPLICATION_STATUS_CONFIG: Record<
  number,
  {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    color: string;
    key: string;
  }
> = {
  8: {
    label: "Applied",
    icon: FileText,
    color: "text-blue-600",
    key: "APPLIED",
  },
  13: {
    label: "Shortlisted",
    icon: UserCheck,
    color: "text-purple-600",
    key: "SHORTLISTED",
  },
  14: {
    label: "On Hold",
    icon: Clock,
    color: "text-orange-600",
    key: "ON_HOLD",
  },
  9: {
    label: "Interview Scheduled",
    icon: CalendarCheck,
    color: "text-indigo-600",
    key: "INTERVIEW_SCHEDULED",
  },
  10: {
    label: "Selected",
    icon: Send,
    color: "text-cyan-600",
    key: "SELECTED",
  },
  11: {
    label: "Offer Accepted",
    icon: CheckCircle2,
    color: "text-green-600",
    key: "OFFER_ACCEPTED",
  },
  12: {
    label: "Selection Offer Declined",
    icon: XCircle,
    color: "text-gray-600",
    key: "OFFER_DECLINED",
  },
  3: {
    label: "Rejected",
    icon: XCircle,
    color: "text-red-600",
    key: "REJECTED",
  },
};

export type StatusCategory = 
  | "ALL"
  | "APPLIED"
  | "SHORTLISTED"
  | "ON_HOLD"
  | "INTERVIEW_SCHEDULED"
  | "SELECTED"
  | "OFFER_ACCEPTED"
  | "OFFER_DECLINED"
  | "REJECTED";
