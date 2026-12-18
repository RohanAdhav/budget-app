import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { radius, spacing } from "../constants/theme";

interface Props {
  value: string;
  onChangeText: (text: string) => void;
  // Closes the search and clears the text.
  onCancel: () => void;
}

// The search field that replaces the "Recent activity" heading while searching:
// a soft filled field with a Cancel button beside it.
export default function SearchBox({ value, onChangeText, onCancel }: Props) {
  return (
    <View style={styles.row}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder="Search by title"
        placeholderTextColor={colors.muted}
        accessibilityLabel="Search entries by title"
        returnKeyType="search"
        autoCorrect={false}
        autoFocus
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close search"
        hitSlop={10}
        onPress={onCancel}
      >
        <Text style={styles.cancel}>Cancel</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  input: {
    flex: 1,
    minWidth: 0,
    height: 44,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.track,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.text,
    outlineWidth: 0,
  },
  cancel: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.primary,
  },
});
