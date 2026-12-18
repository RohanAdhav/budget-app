import { Pressable, StyleSheet, Text, View } from "react-native";
import { money } from "../utils/money";
import { getBudgetStatus } from "../utils/budget";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { spacing } from "../constants/theme";

interface Props {
  spent: number;
  limit: number;
  onPress: () => void;
}

// The budget row at the bottom of the month panel. Teal while fine, amber when it is
// nearly used up, red once it is past the limit.
export default function BudgetCard({ spent, limit, onPress }: Props) {
  const status = getBudgetStatus(spent, limit);

  if (limit <= 0) {
    return (
      <Pressable
        accessibilityRole="button"
        style={[styles.row, styles.empty]}
        onPress={onPress}
      >
        <Text style={styles.label}>Monthly budget</Text>
        <Text style={styles.action}>Set a limit</Text>
      </Pressable>
    );
  }

  const tone = status.isOver
    ? colors.expense
    : status.isNear
      ? colors.warning
      : colors.primary;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Edit monthly budget"
      style={styles.row}
      onPress={onPress}
    >
      <View style={styles.top}>
        <Text style={styles.label}>Monthly budget</Text>
        <Text style={[styles.remaining, { color: tone }]}>
          {money(Math.abs(status.remaining))} {status.isOver ? "over" : "left"}
        </Text>
      </View>
      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            { width: `${status.percentUsed}%`, backgroundColor: tone },
          ]}
        />
      </View>
      <Text style={styles.detail}>
        {money(spent)} of {money(limit)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.rule,
  },
  empty: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
  },
  top: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.muted,
  },
  remaining: {
    fontFamily: fonts.extraBold,
    fontSize: 16,
    fontVariant: ["tabular-nums"],
  },
  action: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.primary,
  },
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.track,
    overflow: "hidden",
    marginTop: spacing.md,
  },
  fill: {
    height: "100%",
    borderRadius: 3,
  },
  detail: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.muted,
    marginTop: spacing.sm,
    fontVariant: ["tabular-nums"],
  },
});
