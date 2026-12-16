import { Pressable, StyleSheet, Text, View } from "react-native";
import { CATEGORIES, type Category } from "../constants/categories";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { radius, spacing } from "../constants/theme";

interface Props {
  value: Category;
  onChange: (category: Category) => void;
}

// Row of tappable chips, one per category. The chosen one is filled in.
export default function CategoryPicker({ value, onChange }: Props) {
  return (
    <View style={styles.row}>
      {CATEGORIES.map((category) => {
        const selected = category === value;
        return (
          <Pressable
            key={category}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            style={[styles.chip, selected && styles.chipSelected]}
            onPress={() => onChange(category)}
          >
            <Text style={[styles.text, selected && styles.textSelected]}>
              {category}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: radius.sm,
    backgroundColor: colors.bg,
    borderWidth: 1.5,
    borderColor: colors.bg,
  },
  chipSelected: {
    backgroundColor: colors.surface,
    borderColor: colors.primary,
  },
  text: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.muted,
    userSelect: "none",
  },
  textSelected: {
    fontFamily: fonts.bold,
    color: colors.primary,
  },
});
