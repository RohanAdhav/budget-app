import { INCOME } from "../constants/transactionTypes";

export const getBalance = (transaction) =>
  transaction.reduce(
    (sum, t) => (t.type === INCOME ? sum + t.amount : sum - t.amount),
    0,
  );

export const getTotalIncome = (transactions) =>
  transactions
    .filter((t) => t.type === INCOME)
    .reduce((sum, t) => sum + t.amount, 0);

export const getTotalSpent = (transactions) =>
  transactions
    .filter((t) => t.type !== INCOME)
    .reduce((sum, t) => sum + t.amount, 0);
