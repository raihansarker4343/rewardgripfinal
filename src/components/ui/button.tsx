"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "gold"
  | "outline"
  | "ghost"
  | "subtle"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#1E1B4B] text-white hover:bg-[#2E296E] shadow-sm active:scale-[0.99]",
  gold: "bg-[#C5A059] text-[#111827] hover:bg-[#b89149] shadow-sm font-semibold active:scale-[0.99]",
  outline:
    "bg-white text-[#111827] border border-[#E6E4DD] hover:border-[#1E1B4B]/40 hover:bg-[#FAF9F6]",
  ghost: "bg-transparent text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6]",
  subtle: "bg-white text-[#1E1B4B] hover:bg-[#EFECE4]",
  danger: "bg-red-600 text-white hover:bg-red-700 shadow-sm",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm rounded-lg",
  md: "h-11 px-5 text-sm rounded-xl",
  lg: "h-12 px-7 text-base rounded-xl",
  icon: "h-10 w-10 rounded-xl p-0",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  asChild = false,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return (
    <Component
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]/60",
        VARIANT_STYLES[variant],
        SIZE_STYLES[size],
        className
      )}
      {...props}
    />
  );
}
