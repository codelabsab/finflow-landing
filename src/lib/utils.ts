import { twMerge } from "tailwind-merge";
import { type ClassValue, clsx } from "clsx";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export function cx(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Tremor Raw focusRing [v0.0.1]
export const focusRing = [
  // base
  "outline outline-offset-1 outline-0 focus-visible:outline-1",
  // outline color
  "outline-brand-primary dark:outline-brand-primary",
];

// Tremor Raw focusInput [v0.0.1]
export const focusInput = [
  // base
  "focus:ring-1",
  // ring color
  "focus:ring-brand-primary focus:dark:ring-brand-primary/30",
  // border color
  "focus:border-brand-primary focus:dark:border-brand-primary",
];

export const hasErrorInput = [
  // base
  "ring-2",
  // border color
  "border-red-500 dark:border-red-700",
  // ring color
  "ring-red-200 dark:ring-red-700/30",
];
