"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      className={cn(
        "overflow-hidden rounded-2xl border border-[#E6E4DD] bg-white pp-shadow-soft transition-colors hover:border-[#C5A059]/60",
        className
      )}
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          "group flex flex-1 items-center justify-between gap-4 px-6 py-5 text-left font-outfit text-lg font-bold text-[#111827] transition-colors hover:bg-[#F9FAFB] cursor-pointer",
          className
        )}
        {...props}
      >
        <span>{children}</span>
        <ChevronDown className="h-5 w-5 shrink-0 text-[#C5A059] transition-transform duration-200 group-data-[state=open]:rotate-180" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      className={cn(
        "border-t border-[#E5E7EB] bg-white px-6 py-4 text-base leading-relaxed text-[#4B5563]",
        className
      )}
      {...props}
    >
      {children}
    </AccordionPrimitive.Content>
  );
}
