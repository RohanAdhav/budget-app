import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { radius, spacing } from "../constants/theme";
import type { ToastState } from "../hooks/useToast";

interface Props {
  toast: ToastState | null;
  onDismiss: () => void;
}

// A short message above the add button, with an optional action such as "Undo".
export default function Toast({ toast, onDismiss }: Props) {
  if (!toast) return null;
  const { message, action } = toast;

  return (
    <View style={styles.wrapper}>
      <View style={styles.column}>
        <View
          style={styles.toast}
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          <Text style={styles.message}>{message}</Text>
          {action && (
            <Pressable
              accessibilityRole="button"
              hitSlop={12}
              onPress={() => {
                action.onPress();
                onDismiss();
              }}
            >
              <Text style={styles.action}>{action.label}</Text>
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    // Sits above the floating add button.
    bottom: 96,
    alignItems: "center",
    paddingHorizontal: 20,
    pointerEvents: "box-none",
  },
  column: {
    width: "100%",
    maxWidth: 440,
    pointerEvents: "box-none",
  },
  toast: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.lg,
    backgroundColor: colors.text,
    borderRadius: radius.md,
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
  },
  message: {
    flex: 1,
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.onPrimary,
  },
  action: {
    fontFamily: fonts.extraBold,
    fontSize: 14,
    color: "#7FD6C2",
    userSelect: "none",
  },
});
