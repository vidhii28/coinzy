// Format a number as Indian rupees without changing its numeric value.
export function formatRupees(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
