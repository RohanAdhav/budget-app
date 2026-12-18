import { type ComponentRef, useEffect, useRef, useState } from "react";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import {
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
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
import BalanceCard from "./src/components/BalanceCard";
import FloatingAddButton from "./src/components/FloatingAddButton";
import ScreenHeader from "./src/components/ScreenHeader";
import TransactionForm from "./src/components/TransactionForm";
import TransactionList from "./src/components/TransactionList";
import ActivityHeader from "./src/components/ActivityHeader";
import { filterByTitle } from "./src/utils/search";
import MonthPanel from "./src/components/MonthPanel";
import Toast from "./src/components/Toast";
import useToast from "./src/hooks/useToast";
import {
  successFeedback,
  tapFeedback,
  warningFeedback,
} from "./src/utils/haptics";
import MonthSwitcher from "./src/components/MonthSwitcher";
import CategoryBreakdown from "./src/components/CategoryBreakdown";
import MonthTotals from "./src/components/MonthTotals";
import useMonth from "./src/hooks/useMonth";
import { getTransactionsInMonth } from "./src/utils/months";
import { exportTransactions } from "./src/services/exportTransactions";

// Keep the splash screen up until the fonts are ready, so text never flashes in a fallback font.
SplashScreen.preventAutoHideAsync();

// Space above the first element inside the scroll view (also used to scroll to the search).
const CONTENT_TOP_PADDING = 48;

// Composes the screen. Data lives in hooks, display lives in components.
export default function App() {
  const {
    transactions,
    deleteTransaction,
    restoreTransaction,
    addTransaction,
    updateTransaction,
  } = useTransactions();
  const form = useTransactionForm({ addTransaction, updateTransaction });
  const toast = useToast();
  const month = useMonth();
  const monthTransactions = getTransactionsInMonth(transactions, month.month);
  const categoryTotals = getCategoryTotals(monthTransactions);
  const fontsReady = useAppFonts();

  const budget = useBudget();
  const [query, setQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { height: windowHeight } = useWindowDimensions();
  const scrollRef = useRef<ScrollViewInstance>(null);
  // Measured at the moment the search opens: a position saved earlier can be stale if
  // the content above has grown since (for example the expanded categories).
  const contentRef = useRef<ComponentRef<typeof View>>(null);
  const activityRef = useRef<ComponentRef<typeof View>>(null);

  useEffect(() => {
    if (fontsReady) SplashScreen.hideAsync();
  }, [fontsReady]);

  // When the search opens, scroll its field to the top of the screen so the keyboard
  // covers empty space instead of the results. The short delay lets the extra room
  // (see contentContainerStyle) be laid out first, otherwise the scroll gets clamped.
  useEffect(() => {
    if (!isSearchOpen) return;
    const timer = setTimeout(() => {
      const header = activityRef.current;
      const content = contentRef.current;
      if (!header || !content) return;
      header.measureLayout(content, (_x, y) => {
        scrollRef.current?.scrollTo({
          y: y + CONTENT_TOP_PADDING - 12,
          animated: true,
        });
      });
    }, 100);
    return () => clearTimeout(timer);
  }, [isSearchOpen]);

  const closeSearch = () => {
    setQuery("");
    setIsSearchOpen(false);
  };

  const handleExport = async () => {
    try {
      const shared = await exportTransactions(transactions);
      if (!shared) toast.show("Sharing isn't available on this device");
    } catch {
      toast.show("Couldn't export. Please try again.");
    }
  };

  // No confirm dialog: remove straight away and offer Undo, which is faster and just as safe.
  const handleDelete = (id: number) => {
    const removed = transactions.find((t) => t.id === id);
    if (!removed) return;
    deleteTransaction(id);
    warningFeedback();
    toast.show(`"${removed.title}" removed`, {
      label: "Undo",
      onPress: () => restoreTransaction(removed),
    });
  };

  const handleSubmit = () => {
    if (!form.canSubmit) return;
    const wasEditing = form.isEditing;
    form.submit();
    successFeedback();
    toast.show(wasEditing ? "Entry updated" : "Entry added");
  };

  const handleSaveBudget = () => {
    if (budget.save()) {
      successFeedback();
      toast.show("Budget saved");
    }
  };

  if (!fontsReady) return null;

  return (
    <View style={styles.root}>
      <ScrollView
        ref={scrollRef}
        style={styles.screen}
        contentContainerStyle={[
          styles.container,
          // Extra room so the list can scroll up under the search field even with few results.
          isSearchOpen && monthTransactions.length > 0 && { paddingBottom: windowHeight },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        <View ref={contentRef} style={styles.content}>
          <ScreenHeader onExport={handleExport} />

          <BalanceCard balance={getBalance(transactions)} />

          <MonthPanel>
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
          </MonthPanel>

          <CategoryBreakdown totals={categoryTotals} />

          <View ref={activityRef}>
            <ActivityHeader
              query={query}
              onQueryChange={setQuery}
              canSearch={monthTransactions.length > 0}
              isOpen={isSearchOpen}
              onOpen={() => setIsSearchOpen(true)}
              onClose={closeSearch}
            />
          </View>
          <TransactionList
            transactions={filterByTitle(monthTransactions, query)}
            onEdit={form.startEdit}
            onDelete={handleDelete}
            searchQuery={query}
            onClearSearch={() => setQuery("")}
          />
        </View>
      </ScrollView>

      <FloatingAddButton
        onPress={() => {
          // New entries are dated today, so show the current month.
          tapFeedback();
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
        onSubmit={handleSubmit}
      />
      <BudgetDialog
        visible={budget.isEditing}
        value={budget.draft}
        onChangeText={budget.setDraft}
        onSave={handleSaveBudget}
        onCancel={budget.close}
      />
      <Toast toast={toast.toast} onDismiss={toast.hide} />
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
    paddingTop: CONTENT_TOP_PADDING,
    // Extra room at the bottom so the floating button never covers the last row.
    paddingBottom: 128,
    paddingHorizontal: 20,
  },
  content: {
    width: "100%",
    maxWidth: 440,
  },
});
