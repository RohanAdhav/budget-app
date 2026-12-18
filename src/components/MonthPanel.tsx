import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../constants/colors";
import { radius, spacing } from "../constants/theme";

// One card for everything about the selected month (switcher, totals, budget),
// instead of three separate boxes that all look equally important.
export default function MonthPanel({ children }: { children: ReactNode }) {
  return <View style={styles.panel}>{children}</View>;
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.rule,
    overflow: "hidden",
    marginBottom: spacing.xl + 4,
  },
});
