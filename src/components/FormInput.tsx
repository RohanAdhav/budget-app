import { useState } from "react";
import { StyleSheet, TextInput, type TextInputProps } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { radius, spacing } from "../constants/theme";

// Text field with a teal border on focus.
export default function FormInput(props: Omit<TextInputProps, "style">) {
  const [focused, setFocused] = useState(false);

  return (
    <TextInput
      {...props}
      style={[styles.input, focused && styles.focused]}
      placeholderTextColor={colors.muted}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    width: "100%",
    minWidth: 0,
    backgroundColor: colors.bg,
    borderWidth: 1.5,
    borderColor: colors.bg,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.text,
    outlineWidth: 0,
  },
  focused: {
    borderColor: colors.primary,
    backgroundColor: colors.surface,
  },
});
