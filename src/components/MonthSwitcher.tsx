import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { radius, spacing } from "../constants/theme";
import { formatMonth } from "../utils/months";

interface Props {
  month: Date;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

// "December 2026" on the left, two small arrow buttons on the right.
export default function MonthSwitcher({
  month,
  canGoNext,
  onPrevious,
  onNext,
}: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{formatMonth(month)}</Text>
      <View style={styles.buttons}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Previous month"
          style={styles.button}
          onPress={onPrevious}
        >
          <Text style={styles.arrow}>‹</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Next month"
          disabled={!canGoNext}
          style={[styles.button, !canGoNext && styles.disabled]}
          onPress={onNext}
        >
          <Text style={styles.arrow}>›</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  label: {
    fontFamily: fonts.extraBold,
    fontSize: 18,
    color: colors.text,
    letterSpacing: -0.3,
  },
  buttons: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  button: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.rule,
    backgroundColor: colors.surface,
  },
  disabled: {
    opacity: 0.35,
  },
  arrow: {
    fontFamily: fonts.bold,
    fontSize: 20,
    color: colors.text,
    userSelect: "none",
  },
});
