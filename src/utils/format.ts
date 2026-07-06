/**
 * Format a number with commas, e.g. 1234567 → "1,234,567"
 */
export function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

/**
 * Format a decimal to 1 decimal place
 */
export function formatDecimal(n: number, decimals = 1): string {
  return Number(n ?? 0).toFixed(decimals);
}

/**
 * Truncate a string to maxLen characters
 */
export function truncate(str: string, maxLen = 60): string {
  if (!str) return "—";
  return str.length > maxLen ? `${str.slice(0, maxLen)}…` : str;
}

/**
 * Return "—" for empty/null/undefined strings
 */
export function display(val: string | number | undefined | null): string {
  if (val === undefined || val === null || val === "") return "—";
  return String(val);
}

/**
 * Capitalize first letter
 */
export function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}
