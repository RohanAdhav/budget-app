import type { Transaction } from "../types/transaction";

// A "month" is represented by a Date on its 1st day, e.g. 1 Dec 2026.
export const startOfMonth = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), 1);

export const shiftMonth = (month: Date, delta: number): Date =>
  new Date(month.getFullYear(), month.getMonth() + delta, 1);

// "December 2026"
export const formatMonth = (month: Date): string =>
  month.toLocaleDateString(undefined, { month: "long", year: "numeric" });

// The saved `date` text depends on the phone's language, so it is unsafe to parse.
// `id` is Date.now() from the moment the entry was created, which works for every
// entry (old ones too) and never changes when an entry is edited.
export const getTransactionsInMonth = (
  transactions: Transaction[],
  month: Date,
): Transaction[] =>
  transactions.filter((t) => {
    const created = new Date(t.id);
    return (
      created.getFullYear() === month.getFullYear() &&
      created.getMonth() === month.getMonth()
    );
  });
