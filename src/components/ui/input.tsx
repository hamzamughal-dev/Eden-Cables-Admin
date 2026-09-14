import React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", label, error, helperText, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block type-label font-semibold text-slate-700"
          >
            {label}
          </label>
        )}
        <input
          id={inputId}
          type={type}
          ref={ref}
          className={cn(
            "flex min-h-[44px] w-full rounded-[6px] border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-muted focus:outline-none focus:border-[#e01b22] focus:ring-1 focus:ring-[#e01b22] disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
            error && "border-[#b3121a] focus:border-[#b3121a] focus:ring-[#b3121a]",
            className
          )}
          {...props}
        />
        {error && <p className="type-caption text-[#b3121a] font-medium mt-1">{error}</p>}
        {helperText && !error && (
          <p className="type-caption text-muted mt-1">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
