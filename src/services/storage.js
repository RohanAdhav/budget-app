import AsyncStorage from "@react-native-async-storage/async-storage";
import { TRANSACTIONS_KEY } from "../constants/storageKeys";


export const loadTransactions = async()=>{
    const data = await AsyncStorage.getItem(TRANSACTIONS_KEY);
    return data ? JSON.parse(data) : [];
}

export const saveTransactions = async (transactions)=>{
    await AsyncStorage.setItem(TRANSACTIONS_KEY , JSON.stringify(transactions));
}