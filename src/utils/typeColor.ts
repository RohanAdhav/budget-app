import { colors } from "../constants/colors";
import { INCOME, type TransactionType } from "../constants/transactionTypes";

// One place that decides which color a transaction type uses.
export const getTypeColor = (type?: TransactionType): string =>
  type === INCOME ? colors.income : colors.expense;
