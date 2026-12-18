import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { radius, spacing } from "../constants/theme";
import SearchBox from "./SearchBox";
import SectionTitle from "./SectionTitle";

interface Props {
  query: string;
  onQueryChange: (text: string) => void;
  // Search only makes sense when the month has entries to search.
  canSearch: boolean;
  // Whether the search field is showing. Owned by the screen, because it also has to
  // scroll the field into view and leave room for it.
  isOpen: boolean;
  onOpen: () => void;
  // Closes the search and clears the text.
  onClose: () => void;
}

// "Recent activity" with a Search button. Tapping it swaps the heading for the search
// field in the same spot, so searching costs no space while it is closed.
export default function ActivityHeader({
  query,
  onQueryChange,
  canSearch,
  isOpen,
  onOpen,
  onClose,
}: Props) {

  if (canSearch && (isOpen || query !== "")) {
    return (
      <SearchBox
        value={query}
        onChangeText={onQueryChange}
        onCancel={onClose}
      />
    );
  }

  return (
    <View style={styles.row}>
      <SectionTitle>Recent activity</SectionTitle>
      {canSearch && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Search entries"
          hitSlop={6}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          onPress={onOpen}
        >
          <Text style={styles.action}>Search</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    // Same height as the search field, so nothing jumps when it opens.
    minHeight: 44,
    marginBottom: spacing.md,
  },
  // Outlined like the Export button, so it reads as something to tap.
  button: {
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.rule,
    backgroundColor: colors.surface,
  },
  pressed: {
    opacity: 0.7,
  },
  action: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.primary,
    userSelect: "none",
  },
});
