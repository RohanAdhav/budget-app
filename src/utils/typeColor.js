import { colors } from "../constants/colors";
import { INCOME } from "../constants/transactionTypes";

// One place that decides which color a transaction type uses.
export const getTypeColor = (type) =>
  type === INCOME ? colors.income : colors.expense;
