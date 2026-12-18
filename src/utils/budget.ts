import { roundToCents } from "./money";

export interface BudgetStatus {
  remaining: number;
  percentUsed: number;
  isOver: boolean;
}

export const getBudgetStatus = (spent: number, limit: number): BudgetStatus => {
  const remaining = roundToCents(limit - spent);
  const percentUsed = limit > 0 ? Math.min((spent/limit) * 100,100) : 0;
  return { remaining, percentUsed, isOver: remaining < 0 };
};
