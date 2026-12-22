import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { sampleExpenses } from '@/data/sampleData';

export type Expense = {
  id: string;
  title: string;
  category: string;
  amountMinor: number;
  date: string;
  note?: string;
};
type NewExpense = Omit<Expense, 'id' | 'date'> & { date?: string };
type ExpenseStore = {
  expenses: Expense[];
  addExpense: (input: NewExpense) => void;
  todayTotal: number;
  todayExpenses: Expense[];
  monthTotal: number;
  monthBudget: number;
  streakDays: number;
  remaining: number;
};
const ExpenseContext = createContext<ExpenseStore | null>(null);

// This file is the only place that needs to change when we connect the backend later.
export function ExpenseProvider({ children }: { children: ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>(sampleExpenses);
  const [settings] = useState({ monthlyBudget: 1_200_000, streakDays: 12 });
  const monthBudget = settings.monthlyBudget;

  function addExpense(input: NewExpense) {
    const expense: Expense = { ...input, id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, date: input.date ?? new Date().toISOString() };
    setExpenses((current) => [expense, ...current]);
  }

  const values = useMemo(() => {
    const now = new Date();
    const todayExpenses = expenses.filter((expense) => {
      const date = new Date(expense.date);
      return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth() && date.getDate() === now.getDate();
    }).sort((a, b) => b.date.localeCompare(a.date));
    const monthExpenses = expenses.filter((expense) => {
      const date = new Date(expense.date);
      return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
    });
    const todayTotal = todayExpenses.reduce((sum, expense) => sum + expense.amountMinor, 0);
    const monthTotal = monthExpenses.reduce((sum, expense) => sum + expense.amountMinor, 0);
    return { todayExpenses, todayTotal, monthTotal };
  }, [expenses]);

  const value: ExpenseStore = { expenses, addExpense, ...values, monthBudget, streakDays: settings.streakDays, remaining: monthBudget - values.monthTotal };
  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
}

export function useExpenses() {
  const value = useContext(ExpenseContext);
  if (!value) throw new Error('useExpenses must be used inside ExpenseProvider');
  return value;
}
