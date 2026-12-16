import type { ReactNode } from "react";
import { StyleSheet, Text } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";

export default function SectionTitle({ children }: { children: ReactNode }) {
  return <Text style={styles.title}>{children}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.extraBold,
    fontSize: 18,
    color: colors.text,
    letterSpacing: -0.3,
  },
});
