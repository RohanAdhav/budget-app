import { INCOME } from "../constants/transactionTypes";
import type { Transaction } from "../types/transaction";
import { roundToCents } from "./money";
import type { Category } from "../constants/categories";

export interface CategoryTotal {
  category: Category;
  total: number;
}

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

  export const getCategoryTotals = (
    transactions : Transaction[],
  ): CategoryTotal[]=>{
    const expenses = transactions.filter((t)=> t.type !== INCOME)
    const sums = new Map<Category,number>();
    for(const t of expenses){
      const category = t.category ?? "Other";
      sums.set(category,(sums.get(category) ?? 0) + t.amount)
    }
    return[...sums.entries()]
      .map(([category,total])=>({category,total : roundToCents(total)}))
      .sort((a,b)=>b.total - a.total)
  }