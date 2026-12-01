import {
  Archive,
  CheckCircle2,
  Clock,
  FileEdit,
  MessageSquare,
  Send,
} from "lucide-react";
import { ApplicationStatus, FitLevel } from "../../types/career";

export function ApplicationStatusIndicator({ status }: { status: ApplicationStatus }) {
  const config: Record<
    ApplicationStatus,
    { textColor: string; bgColor: string; borderColor: string; Icon: typeof Clock }
  > = {
    Drafting: {
      textColor: "text-[#475569]",
      bgColor: "bg-[#F4F2EC]",
      borderColor: "border-[#E6E3DA]",
      Icon: FileEdit,
    },
    Applied: {
      textColor: "text-[#1D4ED8]",
      bgColor: "bg-[#EFF6FF]",
      borderColor: "border-[#BFDBFE]",
      Icon: Send,
    },
    Interviewing: {
      textColor: "text-[#0F2342]",
      bgColor: "bg-[#E0E7FF]",
      borderColor: "border-[#C7D2FE]",
      Icon: MessageSquare,
    },
    Offer: {
      textColor: "text-[#166534]",
      bgColor: "bg-[#F0FDF4]",
      borderColor: "border-[#BBF7D0]",
      Icon: CheckCircle2,
    },
    Archived: {
      textColor: "text-[#64748B]",
      bgColor: "bg-[#F8FAFC]",
      borderColor: "border-[#E2E8F0]",
      Icon: Archive,
    },
  };

  const { textColor, bgColor, borderColor, Icon } = config[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded border whitespace-nowrap ${textColor} ${bgColor} ${borderColor}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export function FitLevelIndicator({ level }: { level: FitLevel }) {
  const styles: Record<FitLevel, string> = {
    "Strong Match": "text-[#166534] bg-[#F0FDF4] border-[#BBF7D0]",
    "Good Match": "text-[#1D4ED8] bg-[#EFF6FF] border-[#BFDBFE]",
    "Partial Match": "text-[#92400E] bg-[#FFFBEB] border-[#FDE68A]",
    "Stretch Role": "text-[#475569] bg-[#F4F2EC] border-[#E6E3DA]",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 text-xs font-bold rounded border whitespace-nowrap ${styles[level]}`}
    >
      {level}
    </span>
  );
}
