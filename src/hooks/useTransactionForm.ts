import { useState } from "react";
import { EXPENSE, type TransactionType } from "../constants/transactionTypes";
import type { Transaction, TransactionInput } from "../types/transaction";
import { parseAmount } from "../utils/money";
import type { Category } from "../constants/categories";
const DEFAULT_CATEGORY: Category = "Other";
interface Options {
  addTransaction: (input: TransactionInput) => void;
  updateTransaction: (id: number, input: TransactionInput) => void;
}

// Owns the form fields, the "adding vs editing" mode and whether the sheet is open.
export default function useTransactionForm({
  addTransaction,
  updateTransaction,
}: Options) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<TransactionType>(EXPENSE);
  const [category,setCategory] = useState<Category>(DEFAULT_CATEGORY);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const reset = () => {
    setEditingId(null);
    setTitle("");
    setAmount("");
    setType(EXPENSE);
    setCategory(DEFAULT_CATEGORY);
  };

  // Open an empty form to add a new transaction.
  const open = () => {
    reset();
    setIsOpen(true);
  };

  // Close the sheet and throw away anything typed.
  const close = () => {
    reset();
    setIsOpen(false);
  };

  // Load an existing transaction into the form and open it.
  const startEdit = (transaction: Transaction) => {
    setEditingId(transaction.id);
    setTitle(transaction.title);
    setAmount(String(transaction.amount));
    setType(transaction.type ?? EXPENSE);
    setIsOpen(true);
    setCategory(transaction.category ?? DEFAULT_CATEGORY);
  };

  const amountValue = parseAmount(amount);
  const isValid = title.trim() !== "" && amountValue !== null && amountValue > 0;

  const submit = () => {
    if (!isValid) return;
    // Only expenses are categorised; income always stores the default.
    const savedCategory = type === EXPENSE ? category : DEFAULT_CATEGORY;
    const input = { title, amount: amountValue, type, category: savedCategory };
    if (editingId !== null) {
      updateTransaction(editingId, input);
    } else {
      addTransaction(input);
    }
    close();
  };

  return {
    title,
    setTitle,
    amount,
    setAmount,
    type,
    setType,
    isEditing: editingId !== null,
    isOpen,
    canSubmit: isValid,
    open,
    close,
    startEdit,
    submit,
    category,
    setCategory
  };
}
