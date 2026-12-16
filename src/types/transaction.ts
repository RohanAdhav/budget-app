import type { TransactionType } from "../constants/transactionTypes";
import type { Category } from "../constants/categories";

// A saved transaction. `type` and `date` are optional because items created
// before those fields existed do not have them (they count as expenses).
export interface Transaction {
  id: number;
  title: string;
  amount: number;
  type?: TransactionType;
  date?: string;
  category?: Category;
}

// What the form hands over. `amount` is text because it comes from a TextInput.
export interface TransactionInput {
  title: string;
  amount: number;
  type: TransactionType;
  category:Category;
}
