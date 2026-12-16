import { StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { spacing } from "../constants/theme";

export default function ScreenHeader() {
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  return (
    <View style={styles.header}>
      <Text style={styles.title}>My Budget</Text>
      <Text style={styles.date}>{today}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginBottom: spacing.xl,
  },
  title: {
    fontFamily: fonts.extraBold,
    fontSize: 26,
    color: colors.text,
    letterSpacing: -0.5,
  },
  date: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.muted,
  },
});
