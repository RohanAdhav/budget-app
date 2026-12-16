import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { radius, spacing } from "../constants/theme";

// Always-visible button that opens the form. Sits at the right edge of the
// content column, the way a thumb reaches it.
export default function FloatingAddButton({ onPress }: { onPress: () => void }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.column}>
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          onPress={onPress}
        >
          <Text style={styles.text}>+ Add entry</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: spacing.xl,
    alignItems: "center",
    paddingHorizontal: 20,
    // Let taps pass through the empty area around the button.
    pointerEvents: "box-none",
  },
  column: {
    width: "100%",
    maxWidth: 440,
    alignItems: "flex-end",
    pointerEvents: "box-none",
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: 15,
    paddingHorizontal: 24,
  },
  pressed: {
    opacity: 0.88,
  },
  text: {
    userSelect: "none",
    color: colors.onPrimary,
    fontFamily: fonts.bold,
    fontSize: 16,
  },
});
