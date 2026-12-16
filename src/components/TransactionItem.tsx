import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { INCOME } from "../constants/transactionTypes";
import type { Transaction } from "../types/transaction";
import { getTypeColor } from "../utils/typeColor";
import { money } from "../utils/money";

interface Props {
  transaction: Transaction;
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: number) => void;
}

export default function TransactionItem({
  transaction,
  onEdit,
  onDelete,
}: Props) {
  const color = getTypeColor(transaction.type);

  return (
    <View style={styles.row}>
      <View style={[styles.bar, { backgroundColor: color }]} />
      <Pressable style={styles.info} onPress={() => onEdit(transaction)}>
        <Text style={styles.title} numberOfLines={1}>
          {transaction.title}
        </Text>
        {transaction.date && <Text style={styles.date}>{transaction.date}</Text>}
      </Pressable>
      <Text style={[styles.amount, { color }]}>
        {transaction.type === INCOME ? "+" : "-"}{money(transaction.amount)}
      </Text>
      <Pressable
        style={({ pressed }) => [
          styles.deleteButton,
          pressed && { opacity: 0.6 },
        ]}
        onPress={() => onDelete(transaction.id)}
      >
        <Text style={styles.deleteText}>✕</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 12,
    paddingRight: 8,
    marginBottom: 8,
    overflow: "hidden",
  },
  bar: {
    width: 4,
    alignSelf: "stretch",
    marginRight: 12,
    borderRadius: 2,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    color: colors.text,
  },
  date: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 2,
  },
  amount: {
    fontSize: 16,
    fontWeight: "700",
    marginHorizontal: 8,
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.bg,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteText: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: "700",
  },
});
