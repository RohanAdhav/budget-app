import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { radius, spacing } from "../constants/theme";
import type { CategoryTotal } from "../utils/calculations";
import { money } from "../utils/money";
import SectionTitle from "./SectionTitle";

interface Props {
  totals: CategoryTotal[];
}

// "Where it went": the month's spending split by category, biggest first.
// Each bar is that category's share of all spending in the month.
// Only the biggest few are shown at first so this block never pushes the list off screen.
const COLLAPSED_COUNT = 3;

export default function CategoryBreakdown({ totals }: Props) {
  const [showAll, setShowAll] = useState(false);
  if (totals.length === 0) return null;
  const spent = totals.reduce((sum, t) => sum + t.total, 0);
  const hiddenCount = totals.length - COLLAPSED_COUNT;
  const visible = showAll ? totals : totals.slice(0, COLLAPSED_COUNT);
  // Tiny shares would round to "0%"; show "<1%" instead of a misleading zero.
  const percentText = (total: number): string => {
    const percent = Math.round((total / spent) * 100);
    return percent < 1 ? "<1%" : `${percent}%`;
  };

  return (
    <View style={styles.wrap}>
      <SectionTitle>Where it went</SectionTitle>
      <View style={styles.group}>
        {visible.map(({ category, total }, index) => (
          <View key={category} style={[styles.row, index > 0 && styles.divider]}>
            <View style={styles.labels}>
              <View style={styles.nameRow}>
                <Text style={styles.name}>{category}</Text>
                <Text style={styles.percent}>{percentText(total)}</Text>
              </View>
              <Text style={styles.amount}>{money(total)}</Text>
            </View>
            <View style={styles.track}>
              <View
                style={[styles.fill, { width: `${(total / spent) * 100}%` }]}
              />
            </View>
          </View>
        ))}
        {hiddenCount > 0 && (
          <Pressable
            accessibilityRole="button"
            style={[styles.row, styles.divider, styles.toggle]}
            onPress={() => setShowAll((current) => !current)}
          >
            <Text style={styles.toggleText}>
              {showAll ? "Show less" : `Show all ${totals.length} categories`}
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: spacing.xl + 4,
  },
  group: {
    marginTop: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.rule,
    paddingHorizontal: spacing.lg,
  },
  row: {
    paddingVertical: 11,
  },
  toggle: {
    alignItems: "center",
  },
  toggleText: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.primary,
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: colors.rule,
  },
  labels: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 6,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: spacing.sm,
  },
  percent: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.muted,
  },
  name: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.text,
  },
  amount: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.text,
    fontVariant: ["tabular-nums"],
  },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.track,
    overflow: "hidden",
  },
  fill: {
    // A small minimum so even a tiny share stays visible next to a huge one.
    minWidth: 6,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.expense,
  },
});
