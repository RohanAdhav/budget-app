export const CATEGORIES = [
  "Food",
  "Rent",
  "Transport",
  "Shopping",
  "Bills",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];