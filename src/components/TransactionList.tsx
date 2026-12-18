import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { radius, spacing } from "../constants/theme";
import type { Transaction } from "../types/transaction";
import TransactionItem from "./TransactionItem";

interface Props {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: number) => void;
  // The text being searched for. When set and nothing matches, say so.
  searchQuery?: string;
  onClearSearch?: () => void;
}

export default function TransactionList({
  transactions,
  onEdit,
  onDelete,
  searchQuery = "",
  onClearSearch,
}: Props) {
  const isSearching = searchQuery.trim() !== "";
  return (
    <View>
      {transactions.length === 0 ? (
        <View style={styles.empty}>
          {isSearching ? (
            <>
              <Text style={styles.emptyTitle}>No results</Text>
              <Text style={styles.emptyHint}>
                {`Nothing in this month matches “${searchQuery.trim()}”.`}
              </Text>
              {onClearSearch && (
                <Pressable
                  accessibilityRole="button"
                  hitSlop={8}
                  onPress={onClearSearch}
                >
                  <Text style={styles.clearLink}>Clear search</Text>
                </Pressable>
              )}
            </>
          ) : (
            <>
              <Text style={styles.emptyTitle}>Nothing here yet</Text>
              <Text style={styles.emptyHint}>
                Add your first expense or income with the button below.
              </Text>
            </>
          )}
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
  clearLink: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.primary,
    marginTop: spacing.md,
  },
  emptyHint: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.muted,
    marginTop: 4,
  },
});
