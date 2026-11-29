import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(cents: number, symbol = "$"): string {
  const dollars = (cents / 100).toFixed(2);
  return `${symbol}${dollars}`;
}
