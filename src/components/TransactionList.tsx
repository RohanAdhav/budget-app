import { StyleSheet, Text } from "react-native";
import { colors } from "../constants/colors";
import type { Transaction } from "../types/transaction";
import SectionTitle from "./SectionTitle";
import TransactionItem from "./TransactionItem";

interface Props {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: number) => void;
}

export default function TransactionList({
  transactions,
  onEdit,
  onDelete,
}: Props) {
  return (
    <>
      <SectionTitle>Transactions</SectionTitle>
      {transactions.length === 0 && (
        <Text style={styles.empty}>
          No transactions yet. Add your first one above.
        </Text>
      )}
      {/* Copy before reversing: reverse() would change the original array. */}
      {[...transactions].reverse().map((transaction) => (
        <TransactionItem
          key={transaction.id}
          transaction={transaction}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  empty: {
    color: colors.muted,
    textAlign: "center",
    paddingVertical: 24,
  },
});
