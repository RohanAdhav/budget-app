import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import {
  EXPENSE,
  INCOME,
  type TransactionType,
} from "../constants/transactionTypes";

// Add a new option here and the toggle grows automatically.
const OPTIONS: { value: TransactionType; label: string; color: string }[] = [
  { value: EXPENSE, label: "Expense", color: colors.expense },
  { value: INCOME, label: "Income", color: colors.income },
];

interface Props {
  value: TransactionType;
  onChange: (type: TransactionType) => void;
}

export default function TypeToggle({ value, onChange }: Props) {
  return (
    <View style={styles.segment}>
      {OPTIONS.map((option) => {
        const active = value === option.value;
        return (
          <Pressable
            key={option.value}
            style={[styles.item, active && { backgroundColor: option.color }]}
            onPress={() => onChange(option.value)}
          >
            <Text style={[styles.text, active && styles.textActive]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  segment: {
    flexDirection: "row",
    backgroundColor: colors.bg,
    borderRadius: 10,
    padding: 4,
    marginBottom: 12,
  },
  item: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  text: {
    fontWeight: "600",
    color: colors.muted,
  },
  textActive: {
    color: "#FFFFFF",
  },
});
