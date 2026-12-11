import Link from "next/link";
import type { ComponentProps } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost-dark";

export const buttonClass = (variant: ButtonVariant = "primary", extra = "") =>
  [
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    variant === "primary" && "bg-accent text-navy-950 hover:bg-[#e8961a] shadow-[0_1px_0_rgb(0_0_0/0.08)]",
    variant === "secondary" && "border border-navy/20 bg-white text-navy hover:border-navy hover:bg-navy-50",
    variant === "ghost-dark" && "border border-white/30 text-white hover:border-white hover:bg-white/10",
    extra,
  ]
    .filter(Boolean)
    .join(" ");

type LinkButtonProps = ComponentProps<typeof Link> & { variant?: ButtonVariant };

export function LinkButton({ variant = "primary", className = "", ...props }: LinkButtonProps) {
  return <Link {...props} className={buttonClass(variant, className)} />;
}
