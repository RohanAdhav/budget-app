import { Pressable, StyleSheet, Text, TextInput } from "react-native";
import { colors } from "../constants/colors";
import type { TransactionType } from "../constants/transactionTypes";
import Card from "./Card";
import SectionTitle from "./SectionTitle";
import TypeToggle from "./TypeToggle";

interface Props {
  title: string;
  onTitleChange: (value: string) => void;
  amount: string;
  onAmountChange: (value: string) => void;
  type: TransactionType;
  onTypeChange: (type: TransactionType) => void;
  isEditing: boolean;
  onSubmit: () => void;
  onCancel: () => void;
}

// Presentational only: all state and logic come in through props.
export default function TransactionForm({
  title,
  onTitleChange,
  amount,
  onAmountChange,
  type,
  onTypeChange,
  isEditing,
  onSubmit,
  onCancel,
}: Props) {
  return (
    <Card>
      <SectionTitle>New transaction</SectionTitle>

      <TypeToggle value={type} onChange={onTypeChange} />

      <TextInput
        style={styles.input}
        placeholder="What for?"
        placeholderTextColor={colors.muted}
        value={title}
        onChangeText={onTitleChange}
      />
      <TextInput
        style={styles.input}
        placeholder="Amount"
        placeholderTextColor={colors.muted}
        keyboardType="numeric"
        value={amount}
        onChangeText={onAmountChange}
      />

      <Pressable
        style={({ pressed }) => [styles.addButton, pressed && { opacity: 0.8 }]}
        onPress={onSubmit}
      >
        <Text style={styles.addButtonText}>{isEditing ? "Save" : "Add"}</Text>
      </Pressable>
      {isEditing && (
        <Pressable style={styles.cancelButton} onPress={onCancel}>
          <Text style={styles.cancelText}>Cancel</Text>
        </Pressable>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
    marginBottom: 12,
  },
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
  },
  addButtonText: {
    userSelect: "none",
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  cancelButton: {
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 4,
  },
  cancelText: {
    color: colors.muted,
    fontSize: 15,
    fontWeight: "600",
  },
});
