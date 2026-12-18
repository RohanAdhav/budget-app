import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { radius, spacing } from "../constants/theme";

export default function ScreenHeader({ onExport }: { onExport: () => void }) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>My Budget</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Export entries to a spreadsheet file"
        hitSlop={6}
        style={({ pressed }) => [styles.action, pressed && styles.pressed]}
        onPress={onExport}
      >
        <Text style={styles.actionText}>Export</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.lg,
  },
  title: {
    fontFamily: fonts.extraBold,
    fontSize: 26,
    color: colors.text,
    letterSpacing: -0.5,
  },
  action: {
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.rule,
    backgroundColor: colors.surface,
  },
  pressed: {
    opacity: 0.7,
  },
  actionText: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.primary,
    userSelect: "none",
  },
});
