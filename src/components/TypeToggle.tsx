import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { radius, spacing } from "../constants/theme";
import {
  EXPENSE,
  INCOME,
  type TransactionType,
} from "../constants/transactionTypes";
import { TYPE_COPY } from "../constants/typeCopy";
import { getTypeColor } from "../utils/typeColor";

// Add a new type here and the switch grows automatically.
const OPTIONS: TransactionType[] = [EXPENSE, INCOME];

interface Props {
  value: TransactionType;
  onChange: (type: TransactionType) => void;
}

// Segmented switch: the chosen side lifts onto a white pill and its text takes the type color.
export default function TypeToggle({ value, onChange }: Props) {
  return (
    <View style={styles.track}>
      {OPTIONS.map((option) => {
        const active = value === option;
        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={[styles.item, active && styles.itemActive]}
            onPress={() => onChange(option)}
          >
            <Text
              style={[
                styles.text,
                active && { color: getTypeColor(option), fontFamily: fonts.bold },
              ]}
            >
              {TYPE_COPY[option].label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: "row",
    backgroundColor: colors.track,
    borderRadius: radius.md,
    padding: 4,
    marginBottom: spacing.xl,
  },
  item: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 11,
    borderRadius: radius.sm,
  },
  itemActive: {
    backgroundColor: colors.surface,
  },
  text: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.muted,
    userSelect: "none",
  },
});
