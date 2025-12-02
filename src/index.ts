/**
 * test-lib - Testing utilities library
 * Part of the meta-repo system
 */

/**
 * Formats multiple string parts into a single message
 * @param parts - String parts to format
 * @returns Formatted message
 */
export function formatMessage(...parts: string[]): string {
  return parts.join(' ');
}

/**
 * Calculates the sum of all provided numbers
 * @param numbers - Numbers to sum
 * @returns Sum of all numbers
 */
export function calculateSum(...numbers: number[]): number {
  return numbers.reduce((acc, num) => acc + num, 0);
}

/**
 * Checks if a value is defined (not null or undefined)
 * @param value - Value to check
 * @returns True if value is defined
 */
export function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

/**
 * Delays execution for a specified number of milliseconds
 * @param ms - Milliseconds to delay
 * @returns Promise that resolves after delay
 */
export async function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Export version info
export const VERSION = '1.0.0';
