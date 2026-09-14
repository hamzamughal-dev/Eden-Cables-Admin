import React from "react";
import { ProductRequestStatus } from "@/types/admin";
import { Clock, PhoneCall, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface RequestStatusBadgeProps {
  status: ProductRequestStatus;
  className?: string;
  showIcon?: boolean;
}

export function RequestStatusBadge({
  status,
  className,
  showIcon = true,
}: RequestStatusBadgeProps) {
  const config = {
    pending: {
      label: "Pending Review",
      icon: Clock,
      style:
        "bg-[#f4f6f8] text-[#23262b] border-[#d5d9de] hover:bg-[#e4e7ea]",
    },
    contacted: {
      label: "Customer Contacted",
      icon: PhoneCall,
      style:
        "bg-[#23262b] text-white border-[#23262b] hover:bg-[#393e46]",
    },
    completed: {
      label: "Completed",
      icon: CheckCircle2,
      style:
        "bg-red-50 text-[#b3121a] border-red-200 hover:bg-red-100",
    },
    cancelled: {
      label: "Cancelled",
      icon: XCircle,
      style:
        "bg-[#f4f6f8] text-[#5a5f66] border-[#e4e7ea] hover:bg-[#e4e7ea]",
    },
  }[status] || {
    label: status,
    icon: Clock,
    style: "bg-[#f4f6f8] text-[#23262b] border-[#e4e7ea]",
  };

  const IconComponent = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors",
        config.style,
        className
      )}
    >
      {showIcon && <IconComponent className="h-3 w-3 shrink-0" />}
      <span>{config.label}</span>
    </span>
  );
}
