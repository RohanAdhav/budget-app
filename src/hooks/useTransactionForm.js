import { useState } from "react";
import { EXPENSE } from "../constants/transactionTypes";

// Owns the form fields and the "adding vs editing" mode.
export default function useTransactionForm({
  addTransaction,
  updateTransaction,
}) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState(EXPENSE);
  const [editingId, setEditingId] = useState(null);

  const reset = () => {
    setEditingId(null);
    setTitle("");
    setAmount("");
    setType(EXPENSE);
  };

  // Load an existing transaction into the form.
  const startEdit = (transaction) => {
    setEditingId(transaction.id);
    setTitle(transaction.title);
    setAmount(String(transaction.amount));
    setType(transaction.type || EXPENSE);
  };

  const submit = () => {
    if (title.trim() === "" || Number(amount) <= 0) return;
    if (editingId) {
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
