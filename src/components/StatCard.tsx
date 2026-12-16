import { StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { radius, spacing } from "../constants/theme";
import { money } from "../utils/money";

interface Props {
  label: string;
  amount: number;
  color: string;
}

// Flat tile with a thin colored bar on its left edge: no shadow, no icon.
export default function StatCard({ label, amount, color }: Props) {
  return (
    <View style={styles.stat}>
      <View style={[styles.bar, { backgroundColor: color }]} />
      <View style={styles.texts}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value} numberOfLines={1}>
          {money(amount)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stat: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.rule,
    overflow: "hidden",
  },
  bar: {
    width: 4,
  },
  texts: {
    flex: 1,
    minWidth: 0,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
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
    marginTop: 2,
    fontVariant: ["tabular-nums"],
  },
});
