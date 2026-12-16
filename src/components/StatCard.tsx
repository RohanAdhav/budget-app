import { StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { money } from "../utils/money";

interface Props {
  label: string;
  amount: number;
  color: string;
  backgroundColor: string;
}

export default function StatCard({
  label,
  amount,
  color,
  backgroundColor,
}: Props) {
  return (
    <View style={[styles.stat, { backgroundColor }]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color }]}>{money(amount)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  stat: {
    flex: 1,
    borderRadius: 12,
    padding: 12,
  },
  label: {
    fontSize: 12,
    color: colors.muted,
  },
  value: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 2,
  },
});
