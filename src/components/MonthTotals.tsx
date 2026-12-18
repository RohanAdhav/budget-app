import { StyleSheet, View } from "react-native";
import { colors } from "../constants/colors";
import StatCard from "./StatCard";

interface Props {
  income: number;
  spent: number;
}

// Money in / money out as two columns inside the month panel.
export default function MonthTotals({ income, spent }: Props) {
  return (
    <View style={styles.row}>
      <StatCard label="Money in" amount={income} color={colors.income} />
      <StatCard label="Money out" amount={spent} color={colors.expense} divided />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: colors.rule,
  },
});
