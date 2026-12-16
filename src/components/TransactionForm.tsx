import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import { radius, spacing } from "../constants/theme";
import type { Category } from "../constants/categories";
import { EXPENSE, type TransactionType } from "../constants/transactionTypes";
import { TYPE_COPY } from "../constants/typeCopy";
import { getTypeColor } from "../utils/typeColor";
import AmountInput from "./AmountInput";
import BottomSheet from "./BottomSheet";
import CategoryPicker from "./CategoryPicker";
import FieldLabel from "./FieldLabel";
import FormInput from "./FormInput";
import TypeToggle from "./TypeToggle";

interface Props {
  visible: boolean;
  onClose: () => void;
  title: string;
  onTitleChange: (value: string) => void;
  amount: string;
  onAmountChange: (value: string) => void;
  type: TransactionType;
  onTypeChange: (type: TransactionType) => void;
  category: Category;
  onCategoryChange: (category: Category) => void;
  isEditing: boolean;
  canSubmit: boolean;
  onSubmit: () => void;
}

// Presentational only: all state and logic come in through props.
export default function TransactionForm({
  visible,
  onClose,
  title,
  onTitleChange,
  amount,
  onAmountChange,
  type,
  onTypeChange,
  category,
  onCategoryChange,
  isEditing,
  canSubmit,
  onSubmit,
}: Props) {
  const copy = TYPE_COPY[type];
  const accent = getTypeColor(type);

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title={`${isEditing ? "Edit" : "New"} ${copy.label.toLowerCase()}`}
    >
      <TypeToggle value={type} onChange={onTypeChange} />

      <FieldLabel>Amount</FieldLabel>
      <AmountInput
        value={amount}
        onChangeText={onAmountChange}
        color={accent}
        autoFocus
      />

      <FieldLabel>{copy.descriptionLabel}</FieldLabel>
      <FormInput
        placeholder={copy.descriptionPlaceholder}
        value={title}
        onChangeText={onTitleChange}
        returnKeyType="done"
        onSubmitEditing={onSubmit}
      />

      {type === EXPENSE && (
        <View style={styles.categoryBlock}>
          <FieldLabel>Category</FieldLabel>
          <CategoryPicker value={category} onChange={onCategoryChange} />
        </View>
      )}

      <View style={styles.footer}>
        <Pressable
          accessibilityRole="button"
          disabled={!canSubmit}
          style={({ pressed }) => [
            styles.submitButton,
            { backgroundColor: canSubmit ? accent : colors.track },
            canSubmit && pressed && styles.submitPressed,
          ]}
          onPress={onSubmit}
        >
          <Text style={[styles.submitText, !canSubmit && styles.submitTextOff]}>
            {isEditing ? "Save changes" : copy.addLabel}
          </Text>
        </Pressable>
        {!canSubmit && (
          <Text style={styles.hint}>Fill in the amount and what it was for.</Text>
        )}
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  categoryBlock: {
    marginTop: spacing.xl,
  },
  footer: {
    marginTop: spacing.xl,
  },
  submitButton: {
    borderRadius: radius.md,
    paddingVertical: 16,
    alignItems: "center",
  },
  submitPressed: {
    opacity: 0.88,
  },
  submitText: {
    userSelect: "none",
    color: colors.onPrimary,
    fontFamily: fonts.bold,
    fontSize: 16,
  },
  submitTextOff: {
    color: colors.muted,
  },
  hint: {
    textAlign: "center",
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.muted,
    marginTop: spacing.sm,
  },
});
