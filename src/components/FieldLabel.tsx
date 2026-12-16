import type { ReactNode } from "react";
import { StyleSheet, Text } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";

// Plain caption above a form field.
export default function FieldLabel({ children }: { children: ReactNode }) {
  return <Text style={styles.label}>{children}</Text>;
}

const styles = StyleSheet.create({
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.muted,
    marginBottom: 8,
  },
});
