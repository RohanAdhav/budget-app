import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { colors } from "./src/constants/colors";
import useTransactions from "./src/hooks/useTransactions";
import useTransactionForm from "./src/hooks/useTransactionForm";
import {
  getBalance,
  getTotalIncome,
  getTotalSpent,
} from "./src/utils/calculations";
import BalanceCard from "./src/components/BalanceCard";
import TransactionForm from "./src/components/TransactionForm";
import TransactionList from "./src/components/TransactionList";

// Composes the screen. Data lives in hooks, display lives in components.
export default function App() {
  const { transactions, deleteTransaction, addTransaction, updateTransaction } =
    useTransactions();
  const form = useTransactionForm({ addTransaction, updateTransaction });

  const handleDelete = (id: number) => {
    deleteTransaction(id);
    // If the item being edited was just deleted, leave edit mode.
    if (id === form.editingId) form.reset();
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.content}>
        <Text style={styles.title}>My Budget</Text>

        <BalanceCard
          balance={getBalance(transactions)}
          income={getTotalIncome(transactions)}
          spent={getTotalSpent(transactions)}
        />

        <TransactionForm
          title={form.title}
          onTitleChange={form.setTitle}
          amount={form.amount}
          onAmountChange={form.setAmount}
          type={form.type}
          onTypeChange={form.setType}
          isEditing={form.isEditing}
          onSubmit={form.submit}
          onCancel={form.reset}
        />

        <TransactionList
          transactions={transactions}
          onEdit={form.startEdit}
          onDelete={handleDelete}
        />
        <StatusBar style="dark" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.bg,
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 16,
  },
  content: {
    width: "100%",
    maxWidth: 420,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 16,
  },
});
