import { StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { spacing } from "../constants/theme";
import { money } from "../utils/money";
import StatCard from "./StatCard";

interface Props {
  balance: number;
  income: number;
  spent: number;
}

// Left-aligned big number on the page itself, then two flat tiles.
export default function BalanceCard({ balance, income, spent }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Balance</Text>
      <Text
        style={[styles.balance, balance < 0 && { color: colors.expense }]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {money(balance)}
      </Text>
      <View style={styles.statsRow}>
        <StatCard label="Money in" amount={income} color={colors.income} />
        <StatCard label="Money out" amount={spent} color={colors.expense} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: spacing.xl + 4,
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.muted,
  },
  balance: {
    fontFamily: fonts.extraBold,
    fontSize: 46,
    color: colors.text,
    letterSpacing: -1.5,
    fontVariant: ["tabular-nums"],
    marginTop: 2,
    marginBottom: spacing.lg,
  },
  statsRow: {
    flexDirection: "row",
    gap: spacing.md,
  },
});
