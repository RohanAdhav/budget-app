import { useEffect, useState } from "react";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, View } from "react-native";
import { colors } from "./src/constants/colors";
import useAppFonts from "./src/hooks/useAppFonts";
import useTransactions from "./src/hooks/useTransactions";
import useTransactionForm from "./src/hooks/useTransactionForm";
import {
  getBalance,
  getCategoryTotals,
  getTotalIncome,
  getTotalSpent,
} from "./src/utils/calculations";
import BudgetDialog from "./src/components/BudgetDialog";
import BudgetCard from "./src/components/BudgetCard";
import useBudget from "./src/hooks/useBudget";
import SearchBox from "./src/components/SearchBox";
import { filterByTitle } from "./src/utils/search";
import BalanceCard from "./src/components/BalanceCard";
import FloatingAddButton from "./src/components/FloatingAddButton";
import ScreenHeader from "./src/components/ScreenHeader";
import TransactionForm from "./src/components/TransactionForm";
import TransactionList from "./src/components/TransactionList";
import useDeleteConfirmation from "./src/hooks/useDeleteConfirmation";
import ConfirmDialog from "./src/components/ConfirmDialog";
import MonthSwitcher from "./src/components/MonthSwitcher";
import CategoryBreakdown from "./src/components/CategoryBreakdown";
import MonthTotals from "./src/components/MonthTotals";
import useMonth from "./src/hooks/useMonth";
import { getTransactionsInMonth } from "./src/utils/months";
import { exportTransactions } from "./src/services/exportTransactions";

// Keep the splash screen up until the fonts are ready, so text never flashes in a fallback font.
SplashScreen.preventAutoHideAsync();

// Composes the screen. Data lives in hooks, display lives in components.
export default function App() {
  const { transactions, deleteTransaction, addTransaction, updateTransaction } =
    useTransactions();
  const form = useTransactionForm({ addTransaction, updateTransaction });
  const deleteConfirmation = useDeleteConfirmation(deleteTransaction);
  const pendingTransaction = transactions.find(
    (t) => t.id === deleteConfirmation.pendingId,
  );
  const month = useMonth();
  const monthTransactions = getTransactionsInMonth(transactions, month.month);
  const categoryTotals = getCategoryTotals(monthTransactions);
  const fontsReady = useAppFonts();

  const [query, setQuery] = useState("");
  const budget = useBudget();

  useEffect(() => {
    if (fontsReady) SplashScreen.hideAsync();
  }, [fontsReady]);

  if (!fontsReady) return null;

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <ScreenHeader onExport={() => exportTransactions(transactions)} />

          <BalanceCard balance={getBalance(transactions)} />

          <MonthSwitcher
            month={month.month}
            canGoNext={month.canGoNext}
            onPrevious={month.previous}
            onNext={month.next}
          />
          <MonthTotals
            income={getTotalIncome(monthTransactions)}
            spent={getTotalSpent(monthTransactions)}
          />

          <BudgetCard
            spent={getTotalSpent(monthTransactions)}
            limit={budget.limit}
            onPress={budget.open}
          />

          <CategoryBreakdown totals={categoryTotals} />

          <SearchBox value={query} onChangeText={setQuery} />

          <TransactionList
            transactions={filterByTitle(monthTransactions, query)}
            onEdit={form.startEdit}
            onDelete={deleteConfirmation.ask}
            isSearching={query.trim() !== ""}
          />
        </View>
      </ScrollView>

      <FloatingAddButton
        onPress={() => {
          // New entries are dated today, so show the current month.
          month.goToCurrent();
          form.open();
        }}
      />

      <TransactionForm
        visible={form.isOpen}
        onClose={form.close}
        title={form.title}
        onTitleChange={form.setTitle}
        amount={form.amount}
        onAmountChange={form.setAmount}
        type={form.type}
        onTypeChange={form.setType}
        category={form.category}
        onCategoryChange={form.setCategory}
        isEditing={form.isEditing}
        canSubmit={form.canSubmit}
        onSubmit={form.submit}
      />
      <ConfirmDialog
        visible={deleteConfirmation.pendingId !== null}
        title="Delete this entry?"
        message={
          pendingTransaction
            ? `"${pendingTransaction?.title}" will be removed. This can't be undone.`
            : "Nothing to Delete"
        }
        confirmLabel="Delete"
        onConfirm={deleteConfirmation.confirm}
        onCancel={deleteConfirmation.cancel}
      />
      <BudgetDialog
        visible={budget.isEditing}
        value={budget.draft}
        onChangeText={budget.setDraft}
        onSave={budget.save}
        onCancel={budget.close}
      />
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  screen: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    paddingTop: 48,
    // Extra room at the bottom so the floating button never covers the last row.
    paddingBottom: 128,
    paddingHorizontal: 20,
  },
  content: {
    width: "100%",
    maxWidth: 440,
  },
});
