import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * cn = className helper
 * Combines clsx (for conditional classes) + tailwind-merge (smartly merges Tailwind classes, removes conflicts)
 * This is the official version used by shadcn/ui
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
