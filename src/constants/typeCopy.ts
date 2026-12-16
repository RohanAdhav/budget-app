import { EXPENSE, INCOME, type TransactionType } from "./transactionTypes";

interface TypeCopy {
  label: string;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  addLabel: string;
}

// All wording that depends on the transaction type, in one place.
export const TYPE_COPY: Record<TransactionType, TypeCopy> = {
  [EXPENSE]: {
    label: "Expense",
    descriptionLabel: "What did you spend on?",
    descriptionPlaceholder: "e.g. Groceries, Rent, Coffee",
    addLabel: "Add expense",
  },
  [INCOME]: {
    label: "Income",
    descriptionLabel: "Where did it come from?",
    descriptionPlaceholder: "e.g. Salary, Freelance, Gift",
    addLabel: "Add income",
  },
};
