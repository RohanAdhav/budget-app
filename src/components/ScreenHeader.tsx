import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { spacing } from "../constants/theme";

export default function ScreenHeader({ onExport }: { onExport: () => void }) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>My Budget</Text>
      <Pressable accessibilityRole="button" onPress={onExport}>
        <Text style={styles.action}>Export</Text>
      </Pressable>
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
  action: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.primary,
  },
});
