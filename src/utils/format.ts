// Format integer paise as rupees, showing decimals only when needed.
export function formatRupees(amountMinor: number): string {
  const value = Math.trunc(amountMinor);
  const sign = value < 0 ? '−' : '';
  const safeAmount = Math.abs(value);
  const rupees = Math.floor(safeAmount / 100).toLocaleString('en-IN');
  const paise = safeAmount % 100;
  return `${sign}₹${rupees}${paise ? `.${String(paise).padStart(2, '0')}` : ''}`;
}
