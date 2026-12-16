import { useState, useEffect } from "react";
import { loadTransactions, saveTransactions } from "../services/storage";

export default function useTransactions() {
  const [transactions, setTransactions] = useState([]);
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

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const addTransaction = ({ title, amount, type }) => {
    const newTransaction = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      type,
      date: new Date().toLocaleDateString(),
    };
    setTransactions([...transactions, newTransaction]);
  };
  const updateTransaction = (id, { title, amount, type }) => {
    setTransactions(
      transactions.map((t) =>
        t.id === id
          ? { ...t, title: title.trim(), amount: Number(amount), type }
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
