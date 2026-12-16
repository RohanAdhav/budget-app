import { StyleSheet, Text, TextInput, View } from "react-native";
import { colors } from "../constants/colors";
import { CURRENCY_SYMBOL } from "../constants/currency";
import { fonts } from "../constants/fonts";
import { spacing } from "../constants/theme";

interface Props {
  value: string;
  onChangeText: (value: string) => void;
  // Color of the digits (vermilion for expense, green for income).
  color: string;
  autoFocus?: boolean;
}

// Large amount field, the main thing to fill in.
export default function AmountInput({
  value,
  onChangeText,
  color,
  autoFocus = false,
}: Props) {
  return (
    <View style={styles.row}>
      <Text style={[styles.currency, { color }]}>{CURRENCY_SYMBOL}</Text>
      <TextInput
        style={[styles.input, { color }]}
        value={value}
        onChangeText={onChangeText}
        placeholder="0.00"
        placeholderTextColor={colors.rule}
        keyboardType="decimal-pad"
        autoFocus={autoFocus}
        selectionColor={color}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: colors.rule,
    marginBottom: spacing.xl,
  },
  currency: {
    fontFamily: fonts.bold,
    fontSize: 30,
    marginRight: spacing.sm,
  },
  input: {
    // minWidth: 0 lets the field shrink inside the row. Without it a web
    // input keeps its default width and sticks out past the sheet.
    flex: 1,
    minWidth: 0,
    fontFamily: fonts.extraBold,
    fontSize: 38,
    paddingVertical: spacing.xs,
    outlineWidth: 0,
  },
});
