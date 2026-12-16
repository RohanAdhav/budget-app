import { StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { money } from "../utils/money";
import Card from "./Card";
import StatCard from "./StatCard";

interface Props {
  balance: number;
  income: number;
  spent: number;
}

export default function BalanceCard({ balance, income, spent }: Props) {
  return (
    <Card>
      <Text style={styles.label}>Current balance</Text>
      <Text
        style={[
          styles.balance,
          { color: balance < 0 ? colors.expense : colors.income },
        ]}
      >
        {money(balance)}
      </Text>
      <View style={styles.statsRow}>
        <StatCard
          label="Income"
          amount={income}
          color={colors.income}
          backgroundColor={colors.incomeBg}
        />
        <StatCard
          label="Spent"
          amount={spent}
          color={colors.expense}
          backgroundColor={colors.expenseBg}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 13,
    color: colors.muted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  balance: {
    fontSize: 40,
    fontWeight: "800",
    marginVertical: 6,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
  },
});
