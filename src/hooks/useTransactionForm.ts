import { useState } from "react";
import { EXPENSE, type TransactionType } from "../constants/transactionTypes";
import type { Transaction, TransactionInput } from "../types/transaction";
import { parseAmount } from "../utils/money";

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
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const reset = () => {
    setEditingId(null);
    setTitle("");
    setAmount("");
    setType(EXPENSE);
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
  };

  const amountValue = parseAmount(amount);
  const isValid = title.trim() !== "" && amountValue !== null && amountValue > 0;

  const submit = () => {
    if (!isValid) return;
    if (editingId !== null) {
      updateTransaction(editingId, { title, amount: amountValue, type });
    } else {
      addTransaction({ title, amount: amountValue, type });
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
  };
}
