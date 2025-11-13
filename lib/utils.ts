/**
 * Utility functions
 */

import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * TODO: Add more utility functions as needed:
 * - Date formatting
 * - Currency formatting
 * - Validation helpers
 * - Error handling utilities
 */

