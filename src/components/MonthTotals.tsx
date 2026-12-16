import { StyleSheet, View } from "react-native";
import { colors } from "../constants/colors";
import { spacing } from "../constants/theme";
import StatCard from "./StatCard";

interface Props {
  income: number;
  spent: number;
}

// The two flat tiles with the selected month's totals.
export default function MonthTotals({ income, spent }: Props) {
  return (
    <View style={styles.row}>
      <StatCard label="Money in" amount={income} color={colors.income} />
      <StatCard label="Money out" amount={spent} color={colors.expense} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: spacing.md,
    marginBottom: spacing.xl + 4,
  },
});
