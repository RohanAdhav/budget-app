import { useState } from "react";
import { EXPENSE, type TransactionType } from "../constants/transactionTypes";
import type { Transaction, TransactionInput } from "../types/transaction";

interface Options {
  addTransaction: (input: TransactionInput) => void;
  updateTransaction: (id: number, input: TransactionInput) => void;
}

// Owns the form fields and the "adding vs editing" mode.
export default function useTransactionForm({
  addTransaction,
  updateTransaction,
}: Options) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<TransactionType>(EXPENSE);
  const [editingId, setEditingId] = useState<number | null>(null);

  const reset = () => {
    setEditingId(null);
    setTitle("");
    setAmount("");
    setType(EXPENSE);
  };

  // Load an existing transaction into the form.
  const startEdit = (transaction: Transaction) => {
    setEditingId(transaction.id);
    setTitle(transaction.title);
    setAmount(String(transaction.amount));
    setType(transaction.type ?? EXPENSE);
  };

  const submit = () => {
    if (title.trim() === "" || Number(amount) <= 0) return;
    if (editingId !== null) {
      updateTransaction(editingId, { title, amount, type });
      setEditingId(null);
      setType(EXPENSE);
    } else {
      addTransaction({ title, amount, type });
    }
    setAmount("");
    setTitle("");
  };

  return {
    title,
    setTitle,
    amount,
    setAmount,
    type,
    setType,
    editingId,
    isEditing: editingId !== null,
    startEdit,
    reset,
    submit,
  };
}
