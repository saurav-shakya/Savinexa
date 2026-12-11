"use client";

import type { ReactNode } from "react";
import { openEnquiry, type EnquiryMode } from "@/lib/enquiry";
import { buttonClass, type ButtonVariant } from "./Button";

type Props = {
  mode: EnquiryMode;
  role?: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  plain?: boolean;
  onClick?: () => void;
};

/**
 * Opens the on-page enquiry form in the given mode. Falls back to a plain
 * anchor to #contact when JavaScript hasn't loaded yet.
 */
export function EnquiryLink({ mode, role, children, variant = "primary", className = "", plain = false, onClick }: Props) {
  return (
    <a
      href="#contact"
      className={plain ? className : buttonClass(variant, className)}
      onClick={(e) => {
        e.preventDefault();
        onClick?.();
        openEnquiry({ mode, role });
      }}
    >
      {children}
    </a>
  );
}
