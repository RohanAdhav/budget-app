import type { ReactNode } from "react";
import { StyleSheet, Text } from "react-native";
import { colors } from "../constants/colors";

export default function SectionTitle({ children }: { children: ReactNode }) {
  return <Text style={styles.title}>{children}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 12,
  },
});
