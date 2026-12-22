// Convert a typed rupee amount to paise using strings only.
export function parseToMinor(text: string): number {
  const value = text.trim();
  if (!/^\d+(\.\d{0,2})?$/.test(value)) return 0;
  const [rupees, paise = ''] = value.split('.');
  const minor = Number.parseInt(rupees, 10) * 100 + Number.parseInt(paise.padEnd(2, '0'), 10);
  return Number.isSafeInteger(minor) ? minor : 0;
}
