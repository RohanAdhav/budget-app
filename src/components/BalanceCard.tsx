import { StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { spacing } from "../constants/theme";
import { money } from "../utils/money";

interface Props {
  balance: number;
}

// Left-aligned big number on the page itself. This is the balance of ALL entries,
// whichever month is selected below.
export default function BalanceCard({ balance }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Total balance</Text>
      <Text
        style={[styles.balance, balance < 0 && { color: colors.expense }]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {money(balance)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: spacing.xl,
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
  },
});
