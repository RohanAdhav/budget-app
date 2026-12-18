import { Pressable, StyleSheet, Text, View } from "react-native";
import { money } from "../utils/money";
import { getBudgetStatus } from "../utils/budget";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { radius, spacing } from "../constants/theme";

interface Props {
  spent: number;
  limit: number;
  onPress: () => void;
}

export default function BudgetCard({ spent, limit, onPress }: Props) {
  const status = getBudgetStatus(spent, limit);

  if (limit <= 0) {
    return (
      <Pressable onPress={onPress} style={styles.card}>
        <Text style={styles.prompt}>Set a monthly budget</Text>
      </Pressable>
    );
  }

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.label}>Monthly budget</Text>
      <Text style={styles.remaining}>
        {money(Math.abs(status.remaining))} {status.isOver ? "over" : "left"}
      </Text>
      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            {
              width: `${status.percentUsed}%`,
              backgroundColor: status.isOver ? colors.expense : colors.primary,
            },
          ]}
        />
      </View>
      <Text style={styles.detail}>
        {money(spent)} of {money(limit)}
      </Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.rule,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginBottom: spacing.xl + 4,
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.muted,
  },
  remaining: {
    fontFamily: fonts.extraBold,
    fontSize: 26,
    color: colors.text,
    marginTop: 4,
    fontVariant: ["tabular-nums"],
  },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.track,
    overflow: "hidden",
    marginTop: spacing.md,
  },
  fill: {
    height: "100%",
    borderRadius: 4,
  },
  detail: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.muted,
    marginTop: spacing.sm,
  },
  prompt: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.primary,
  },
});
