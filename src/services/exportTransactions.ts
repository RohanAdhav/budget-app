import { File, Paths } from "expo-file-system";
import { toCsv } from "../utils/exportCsv";
import { Transaction } from "../types/transaction";
import * as Sharing from "expo-sharing"

export const exportTransactions = async (transactions: Transaction[]) => {
  const file = new File(Paths.cache, "my-budget.csv");
  file.create({ overwrite: true });
  file.write(toCsv(transactions));
  if(await Sharing.isAvailableAsync()){
    await Sharing.shareAsync(file.uri,{
        mimeType: "text/csv",
        dialogTitle: "Export my budget",
    })
  }  
};
