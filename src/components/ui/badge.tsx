import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "cyan" | "emerald" | "warning" | "destructive" | "info";
}

export function Badge({
  className,
  variant = "default",
  children,
  ...props
}: BadgeProps) {
  const variants = {
    default: "bg-[#23262b] text-white border border-[#23262b]",
    secondary: "bg-[#f4f6f8] text-[#23262b] border border-[#e4e7ea]",
    outline: "border border-[#23262b] text-[#23262b]",
    cyan: "bg-[#f4f6f8] text-[#23262b] border border-[#e4e7ea]",
    emerald: "bg-[#23262b] text-white border border-[#23262b]",
    warning: "bg-[#f4f6f8] text-[#23262b] border border-[#d5d9de]",
    destructive: "bg-red-50 text-[#b3121a] border border-red-200",
    info: "bg-[#f4f6f8] text-[#23262b] border border-[#e4e7ea]",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
