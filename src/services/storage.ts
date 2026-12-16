import AsyncStorage from "@react-native-async-storage/async-storage";
import { TRANSACTIONS_KEY } from "../constants/storageKeys";
import type { Transaction } from "../types/transaction";

export const loadTransactions = async (): Promise<Transaction[]> => {
  const data = await AsyncStorage.getItem(TRANSACTIONS_KEY);
  return data ? (JSON.parse(data) as Transaction[]) : [];
};

export const saveTransactions = async (
  transactions: Transaction[],
): Promise<void> => {
  await AsyncStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
};
