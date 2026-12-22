// Shared category labels and quick-add defaults.
export const categories = [
  { name: 'Food' },
  { name: 'Transport' },
  { name: 'Groceries' },
  { name: 'Shopping' },
  { name: 'Bills' },
  { name: 'Entertainment' },
  { name: 'Health' },
  { name: 'Travel' },
  { name: 'Other' },
];

export const quickAddCategories: Record<string, string> = {
  Coffee: 'Food',
  Lunch: 'Food',
  Auto: 'Transport',
  Snack: 'Food',
};

export const quickAdds = ['Coffee', 'Lunch', 'Auto', 'Snack'];
