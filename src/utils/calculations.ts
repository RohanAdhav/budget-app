import { INCOME } from "../constants/transactionTypes";
import type { Transaction } from "../types/transaction";
import { roundToCents } from "./money";

// Income adds to the balance. Everything else (including old items with no type) subtracts.
export const getBalance = (transactions: Transaction[]): number =>
  roundToCents(
    transactions.reduce(
      (sum, t) => (t.type === INCOME ? sum + t.amount : sum - t.amount),
      0,
    ),
  );

export const getTotalIncome = (transactions: Transaction[]): number =>
  roundToCents(
    transactions
      .filter((t) => t.type === INCOME)
      .reduce((sum, t) => sum + t.amount, 0),
  );

export const getTotalSpent = (transactions: Transaction[]): number =>
  roundToCents(
    transactions
      .filter((t) => t.type !== INCOME)
      .reduce((sum, t) => sum + t.amount, 0),
  );
