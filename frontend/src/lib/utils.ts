/**
 * Merges conditional class names (clsx) and resolves conflicting
 * Tailwind utility classes (tailwind-merge).
 */

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
