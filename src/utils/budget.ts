import { roundToCents } from "./money";

// From this share of the limit onwards the budget counts as "nearly used up".
export const NEAR_LIMIT_PERCENT = 80;

export interface BudgetStatus {
  remaining: number;
  percentUsed: number;
  isOver: boolean;
  // Close to the limit but not past it yet: a warning, not an error.
  isNear: boolean;
}

export const getBudgetStatus = (spent: number, limit: number): BudgetStatus => {
  const remaining = roundToCents(limit - spent);
  const percentUsed = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;
  const isOver = remaining < 0;
  return {
    remaining,
    percentUsed,
    isOver,
    isNear: limit > 0 && !isOver && percentUsed >= NEAR_LIMIT_PERCENT,
  };
};
