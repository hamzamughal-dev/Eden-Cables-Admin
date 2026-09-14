import React, { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "red"
    | "secondary"
    | "outline"
    | "ghost"
    | "white"
    | "danger"
    // deprecated aliases — map to red; kept so existing call sites don't break
    | "emerald"
    | "primary";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "red",
      size = "md",
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    // ── Base ─────────────────────────────────────────────────────────────────
    // Rules that must NEVER be overridden:
    //   whitespace-nowrap → text never reflows on state change
    //   leading-none      → explicit line-height; no browser default adding height
    //   font-semibold     → single weight; hover/active/focus NEVER change it
    //   select-none       → no text-highlight flash on rapid click
    //   focus-visible ring → always red, keyboard-accessible
    //   disabled          → opacity-50 + pointer-events-none; no hover effects fire
    const base =
      "inline-flex items-center justify-center " +
      "font-semibold leading-none whitespace-nowrap select-none " +
      "rounded-[6px] border border-transparent " +
      "transition-all duration-150 cursor-pointer " +
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e01b22] focus-visible:ring-offset-2 " +
      "disabled:pointer-events-none disabled:opacity-50";

    // ── Variants ─────────────────────────────────────────────────────────────
    // Hover / active states change ONLY:
    //   background-color, border-color, box-shadow, translateY
    // They NEVER change: font-size, font-weight, padding, line-height
    const variants: Record<string, string> = {
      // Primary CTA — red fill
      red: [
        "bg-[#e01b22] text-white border-[#e01b22]",
        "shadow-sm",
        "hover:bg-[#b3121a] hover:border-[#b3121a]",
        "hover:-translate-y-px hover:shadow-[0_6px_20px_rgba(224,27,34,0.30)]",
        "active:translate-y-0 active:shadow-sm",
      ].join(" "),

      // Soft secondary — light grey fill
      secondary: [
        "bg-slate-100 text-slate-800 border-slate-200",
        "hover:bg-slate-200 hover:border-slate-300",
        "active:bg-slate-300",
      ].join(" "),

      // Bordered outline — charcoal at rest → charcoal fill on hover
      outline: [
        "bg-transparent text-slate-700 border-slate-300",
        "hover:bg-slate-50 hover:text-slate-900 hover:border-slate-400",
        "active:bg-slate-100",
      ].join(" "),

      // Ghost — identical to outline
      ghost: [
        "bg-transparent text-slate-700 border-slate-300",
        "hover:bg-slate-50 hover:text-slate-900 hover:border-slate-400",
        "active:bg-slate-100",
      ].join(" "),

      // White — for use on dark or red backgrounds only
      white: [
        "bg-white text-[#e01b22] border-white",
        "shadow-md",
        "hover:bg-slate-50 hover:border-slate-50",
        "active:bg-slate-100",
      ].join(" "),

      // Danger — destructive actions (delete confirms)
      danger: [
        "bg-[#b3121a] text-white border-[#b3121a]",
        "shadow-sm",
        "hover:bg-[#8e0e14] hover:border-[#8e0e14]",
        "active:bg-[#6f0b10]",
      ].join(" "),

      // Deprecated aliases → red
      emerald:
        "bg-[#e01b22] text-white border-[#e01b22] shadow-sm " +
        "hover:bg-[#b3121a] hover:border-[#b3121a] hover:-translate-y-px hover:shadow-[0_6px_20px_rgba(224,27,34,0.30)] " +
        "active:translate-y-0 active:shadow-sm",
      primary:
        "bg-[#e01b22] text-white border-[#e01b22] shadow-sm " +
        "hover:bg-[#b3121a] hover:border-[#b3121a] hover:-translate-y-px hover:shadow-[0_6px_20px_rgba(224,27,34,0.30)] " +
        "active:translate-y-0 active:shadow-sm",
    };

    // ── Sizes ─────────────────────────────────────────────────────────────────
    // Height is FIXED via h-*. Callers must NOT add py-* — it overrides h-*.
    // .btn-sm: expands to min-h-[44px] on touch devices via globals.css media query.
    const sizes: Record<string, string> = {
      sm: "btn-sm h-8 px-4 text-xs gap-1.5",   // 32px desktop; 44px on touch (via CSS)
      md: "h-11 px-5 text-sm gap-2",            // 44px always — touch-safe
      lg: "h-13 px-7 text-base gap-2.5",        // 52px always — touch-safe
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading && (
          <Loader2
            className="animate-spin shrink-0"
            // Sized to current font-size so spinner never forces a height change
            style={{ width: "1em", height: "1em" }}
          />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
