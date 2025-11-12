import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

// This function safely merges Tailwind classes, prioritizing newer classes 
// and providing the 'Shadcn-style' class management flexibility.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
