import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  Pressable,
} from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Design tokens: one place for every color, so the whole app stays consistent.
const colors = {
  bg: "#F4F6FB",
  card: "#FFFFFF",
  text: "#111827",
  muted: "#6B7280",
  border: "#E5E7EB",
  primary: "#4F46E5",
  income: "#16A34A",
  incomeBg: "#DCFCE7",
  expense: "#DC2626",
  expenseBg: "#FEE2E2",
};

// Presentation only: -430 becomes "-$430" instead of "$-430".
const money = (n) => (n < 0 ? `-$${Math.abs(n)}` : `$${n}`);

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const balance = expenses.reduce(
    (sum, e) => (e.type === "income" ? sum + e.amount : sum - e.amount),
    0,
  );
  const [amount, setAmount] = useState("");
  const [title, setTitle] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [type, setType] = useState("expense");
  const [editingId,setEditingId] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem("expenses").then((data) => {
      if (data) {
        setExpenses(JSON.parse(data));
      }
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) {
      AsyncStorage.setItem("expenses", JSON.stringify(expenses));
    }
  }, [expenses, loaded]);

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setAmount("");
    setType("expense");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
    // If the item being edited was just deleted, leave edit mode.
    if (id === editingId) resetForm();
  };

  const startEdit = (e)=>{
    setEditingId(e.id);
    setTitle(e.title);
    setAmount(String(e.amount));
    setType(e.type || "expense")
  }
  const income = expenses
    .filter((e) => e.type === "income")
    .reduce((sum, e) => sum + e.amount, 0);
  const spent = expenses
    .filter((e) => e.type !== "income")
    .reduce((sum, e) => sum + e.amount, 0);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.content}>
        <Text style={styles.title}>My Budget</Text>

        {/* Balance card */}
        <View style={styles.card}>
          <Text style={styles.label}>Current balance</Text>
          <Text
            style={[
              styles.balance,
              { color: balance < 0 ? colors.expense : colors.income },
            ]}
          >
            {money(balance)}
          </Text>
          <View style={styles.statsRow}>
            <View style={[styles.stat, { backgroundColor: colors.incomeBg }]}>
              <Text style={styles.statLabel}>Income</Text>
              <Text style={[styles.statValue, { color: colors.income }]}>
                {money(income)}
              </Text>
            </View>
            <View style={[styles.stat, { backgroundColor: colors.expenseBg }]}>
              <Text style={styles.statLabel}>Spent</Text>
              <Text style={[styles.statValue, { color: colors.expense }]}>
                {money(spent)}
              </Text>
            </View>
          </View>
        </View>

        {/* Add form card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>New transaction</Text>

          <View style={styles.segment}>
            <Pressable
              style={[
                styles.segmentItem,
                type === "expense" && { backgroundColor: colors.expense },
              ]}
              onPress={() => setType("expense")}
            >
              <Text
                style={[
                  styles.segmentText,
                  type === "expense" && styles.segmentTextActive,
                ]}
              >
                Expense
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.segmentItem,
                type === "income" && { backgroundColor: colors.income },
              ]}
              onPress={() => setType("income")}
            >
              <Text
                style={[
                  styles.segmentText,
                  type === "income" && styles.segmentTextActive,
                ]}
              >
                Income
              </Text>
            </Pressable>
          </View>

          <TextInput
            style={styles.input}
            placeholder="What for?"
            placeholderTextColor={colors.muted}
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={styles.input}
            placeholder="Amount"
            placeholderTextColor={colors.muted}
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />

          <Pressable
            style={({ pressed }) => [
              styles.addButton,
              pressed && { opacity: 0.8 },
            ]}
            onPress={() => {
              if (title.trim() === "" || Number(amount) <= 0) return;
              if (editingId) {
                setExpenses(
                  expenses.map((e) =>
                    e.id === editingId
                      ? { ...e, title: title.trim(), amount: Number(amount), type: type }
                      : e,
                  ),
                );
                setEditingId(null);
                setType("expense");
              } else {
                setExpenses([
                  ...expenses,
                  {
                    id: Date.now(),
                    title: title.trim(),
                    amount: Number(amount),
                    type: type,
                    date: new Date().toLocaleDateString(),
                  },
                ]);
              }
              setAmount("");
              setTitle("");
            }}
          >
            <Text style={styles.addButtonText}>
              {editingId ? "Save" : "Add"}
            </Text>
          </Pressable>
          {editingId && (
            <Pressable style={styles.cancelButton} onPress={resetForm}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          )}
        </View>

        {/* Transactions list */}
        <Text style={styles.sectionTitle}>Transactions</Text>
        {expenses.length === 0 && (
          <Text style={styles.empty}>
            No transactions yet. Add your first one above.
          </Text>
        )}
        {[...expenses].reverse().map((e) => (
          <View key={e.id} style={styles.row}>
            <View
              style={[
                styles.rowBar,
                {
                  backgroundColor:
                    e.type === "income" ? colors.income : colors.expense,
                },
              ]}
            />
            <Pressable style={{ flex: 1 }} onPress={()=> startEdit(e)}>
              <Text style={styles.rowTitle} numberOfLines={1}>
                {e.title}
              </Text>
              {e.date && <Text style={styles.rowDate}>{e.date}</Text>}
            </Pressable>
            <Text
              style={[
                styles.rowAmount,
                { color: e.type === "income" ? colors.income : colors.expense },
              ]}
            >
              {e.type === "income" ? "+" : "-"}${e.amount}
            </Text>
            <Pressable
              style={({ pressed }) => [
                styles.deleteButton,
                pressed && { opacity: 0.6 },
              ]}
              onPress={() => deleteExpense(e.id)}
            >
              <Text style={styles.deleteText}>✕</Text>
            </Pressable>
          </View>
        ))}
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
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  label: {
    fontSize: 13,
    color: colors.muted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  balance: {
    fontSize: 40,
    fontWeight: "800",
    marginVertical: 6,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
  },
  stat: {
    flex: 1,
    borderRadius: 12,
    padding: 12,
  },
  statLabel: {
    fontSize: 12,
    color: colors.muted,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 12,
  },
  segment: {
    flexDirection: "row",
    backgroundColor: colors.bg,
    borderRadius: 10,
    padding: 4,
    marginBottom: 12,
  },
  segmentItem: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  segmentText: {
    fontWeight: "600",
    color: colors.muted,
  },
  segmentTextActive: {
    color: "#FFFFFF",
  },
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
  addButtonText: {
    userSelect: "none",
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  empty: {
    color: colors.muted,
    textAlign: "center",
    paddingVertical: 24,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 12,
    paddingRight: 8,
    marginBottom: 8,
    overflow: "hidden",
  },
  rowBar: {
    width: 4,
    alignSelf: "stretch",
    marginRight: 12,
    borderRadius: 2,
  },
  rowTitle: {
    fontSize: 16,
    color: colors.text,
  },
  rowAmount: {
    fontSize: 16,
    fontWeight: "700",
    marginHorizontal: 8,
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.bg,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteText: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: "700",
  },
  rowDate: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 2,
  },
});
