import { StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { spacing } from "../constants/theme";
import { money } from "../utils/money";

interface Props {
  label: string;
  amount: number;
  color: string;
  // Draws a hairline on the left, to separate it from the column before it.
  divided?: boolean;
}

// One column of the month totals: a small colored dot, the label, the amount.
export default function StatCard({ label, amount, color, divided = false }: Props) {
  return (
    <View style={[styles.stat, divided && styles.divided]}>
      <View style={styles.labelRow}>
        <View style={[styles.dot, { backgroundColor: color }]} />
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={styles.value} numberOfLines={1} adjustsFontSizeToFit>
        {money(amount)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  stat: {
    flex: 1,
    minWidth: 0,
    padding: spacing.lg,
  },
  divided: {
    borderLeftWidth: 1,
    borderLeftColor: colors.rule,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.muted,
  },
  value: {
    fontFamily: fonts.bold,
    fontSize: 18,
    color: colors.text,
    marginTop: 4,
    fontVariant: ["tabular-nums"],
  },
});
