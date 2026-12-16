import { useEffect, useState } from "react";
import { loadTransactions, saveTransactions } from "../services/storage";
import type { Transaction, TransactionInput } from "../types/transaction";
import { roundToCents } from "../utils/money";

export default function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadTransactions().then((data) => {
      setTransactions(data);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) saveTransactions(transactions);
  }, [transactions, loaded]);

  const deleteTransaction = (id: number) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const addTransaction = ({ title, amount, type,category }: TransactionInput) => {
    const newTransaction: Transaction = {
      id: Date.now(),
      title: title.trim(),
      amount: roundToCents(amount),
      type,
      category,
      date: new Date().toLocaleDateString(),
    };
    setTransactions([...transactions, newTransaction]);
  };

  const updateTransaction = (
    id: number,
    { title, amount, type, category }: TransactionInput,
  ) => {
    setTransactions(
      transactions.map((t) =>
        t.id === id
          ? { ...t, title: title.trim(), amount: roundToCents(amount), type , category }
          : t,
      ),
    );
  };

  return {
    transactions,
    deleteTransaction,
    addTransaction,
    updateTransaction,
  };
}
