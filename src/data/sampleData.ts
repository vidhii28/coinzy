// These sample expenses seed the in-memory store at app start.
const now = new Date();
const todayAt = (hours: number) => {
  const date = new Date(now);
  date.setHours(hours, 0, 0, 0);
  return date.toISOString();
};
const earlierThisMonth = new Date(now);
earlierThisMonth.setDate(Math.max(1, earlierThisMonth.getDate() - 1));
earlierThisMonth.setHours(12, 0, 0, 0);

export const sampleExpenses = [
  { id: 'sample-lunch', title: 'Lunch with friends', category: 'Food', amountMinor: 24000, date: todayAt(13), note: 'Split 3 ways, your share' },
  { id: 'sample-auto', title: 'Auto to campus', category: 'Transport', amountMinor: 8000, date: todayAt(10) },
  { id: 'sample-coffee', title: 'Coffee', category: 'Food', amountMinor: 2000, date: todayAt(8) },
  { id: 'sample-market', title: 'Monthly purchases', category: 'Groceries', amountMinor: 808000, date: earlierThisMonth.toISOString() },
];

