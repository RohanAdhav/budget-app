import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { INCOME } from "../constants/transactionTypes";
import { spacing } from "../constants/theme";
import type { Transaction } from "../types/transaction";
import { money } from "../utils/money";
import { getTypeColor } from "../utils/typeColor";

interface Props {
  transaction: Transaction;
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: number) => void;
}

// One row inside the grouped list: title + date on the left, amount and remove on the right.
export default function TransactionItem({
  transaction,
  onEdit,
  onDelete,
}: Props) {
  const color = getTypeColor(transaction.type);
  const isIncome = transaction.type === INCOME;
  // Expenses show their category; old entries without one count as "Other".
  const parts = [
    isIncome ? null : (transaction.category ?? "Other"),
    transaction.date ?? "No date",
  ];
  const subtitle = parts.filter(Boolean).join(" · ");

  return (
    <View style={styles.row}>
      <Pressable style={styles.main} onPress={() => onEdit(transaction)}>
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={1}>
            {transaction.title}
          </Text>
          <Text style={styles.date}>{subtitle}</Text>
        </View>
        <Text style={[styles.amount, { color }]}>
          {isIncome ? "+" : "−"}
          {money(transaction.amount)}
        </Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Delete ${transaction.title}`}
        hitSlop={{ top: 8, bottom: 8, left: 4, right: 8 }}
        style={styles.deleteButton}
        onPress={() => onDelete(transaction.id)}
      >
        <Text style={styles.deleteText}>Remove</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: spacing.lg,
    paddingRight: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.rule,
  },
  main: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: 14,
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.text,
  },
  date: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.muted,
    marginTop: 2,
  },
  amount: {
    fontFamily: fonts.bold,
    fontSize: 16,
    fontVariant: ["tabular-nums"],
  },
  deleteButton: {
    minHeight: 44,
    justifyContent: "center",
    paddingLeft: spacing.md,
  },
  deleteText: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.muted,
  },
});
