export const INCOME = "income";
export const EXPENSE = "expense";

// "income" | "expense" - derived from the constants so there is one source of truth.
export type TransactionType = typeof INCOME | typeof EXPENSE;
