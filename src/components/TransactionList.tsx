import { StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { radius, spacing } from "../constants/theme";
import type { Transaction } from "../types/transaction";
import SectionTitle from "./SectionTitle";
import TransactionItem from "./TransactionItem";

interface Props {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: number) => void;
  isSearching?: boolean;
}

export default function TransactionList({
  transactions,
  onEdit,
  onDelete,
  isSearching = false,
}: Props) {
  return (
    <View>
      <View style={styles.heading}>
        <SectionTitle>Recent activity</SectionTitle>
        {transactions.length > 0 && (
          <Text style={styles.hint}>Tap a row to edit</Text>
        )}
      </View>
      {transactions.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>
            {isSearching ? "No Matches" : "Nothing here yet"}
          </Text>
          <Text style={styles.emptyHint}>
            {isSearching
              ? "Try a different word. "
              : "Add your first expense or income with the button below."}
          </Text>
        </View>
      ) : (
        // One bordered group with hairlines, instead of a separate card per row.
        <View style={styles.group}>
          {/* Copy before reversing: reverse() would change the original array. */}
          {[...transactions].reverse().map((transaction, index) => (
            <View key={transaction.id} style={index === 0 && styles.first}>
              <TransactionItem
                transaction={transaction}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  hint: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.muted,
  },
  group: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.rule,
    overflow: "hidden",
  },
  // The first row needs no divider above it: the group border is enough.
  first: {
    marginTop: -1,
  },
  empty: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.rule,
    padding: spacing.xl,
  },
  emptyTitle: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.text,
  },
  emptyHint: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.muted,
    marginTop: 4,
  },
});
