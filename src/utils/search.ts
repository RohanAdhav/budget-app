import { Transaction } from "../types/transaction";

export const filterByTitle = (
    transactions:Transaction[],
    query:string,
):Transaction[]=>{
    const text = query.trim().toLowerCase();
    if(text === "") return transactions;
    return transactions.filter((t)=> t.title.toLowerCase().includes(text));
}