import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge class names together and deduplicate Tailwind CSS classes
 */
export function cn(...classes) {
  return twMerge(clsx(classes));
}

export default cn;