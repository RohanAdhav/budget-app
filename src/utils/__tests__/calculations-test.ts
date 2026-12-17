import type { Transaction } from "../../types/transaction";
import {
  getBalance,
  getCategoryTotals,
  getTotalIncome,
  getTotalSpent,
} from "../calculations";

const income = (amount: number): Transaction => ({
  id: Math.random(),
  title: "in",
  amount,
  type: "income",
});

const expense = (
  amount: number,
  category?: Transaction["category"],
): Transaction => ({
  id: Math.random(),
  title: "out",
  amount,
  type: "expense",
  category,
});

// Saved before `type` existed: counts as an expense.
const legacy = (amount: number): Transaction => ({
  id: Math.random(),
  title: "old",
  amount,
});

describe("balance and totals", () => {
  const list = [income(1000), expense(250.5), legacy(49.5)];

  it("adds income and subtracts everything else", () => {
    expect(getBalance(list)).toBe(700);
    expect(getTotalIncome(list)).toBe(1000);
    expect(getTotalSpent(list)).toBe(300);
  });

  it("returns 0 for an empty list", () => {
    expect(getBalance([])).toBe(0);
    expect(getTotalIncome([])).toBe(0);
    expect(getTotalSpent([])).toBe(0);
  });

  it("can go negative", () => {
    expect(getBalance([expense(10)])).toBe(-10);
  });

  it("does not show floating point noise", () => {
    expect(getTotalSpent([expense(0.1), expense(0.2)])).toBe(0.3);
    expect(getBalance([income(0.3), expense(0.1)])).toBe(0.2);
  });
});

describe("getCategoryTotals", () => {
  it("adds up expenses per category and sorts biggest first", () => {
    const result = getCategoryTotals([
      expense(100, "Food"),
      expense(10000, "Rent"),
      expense(50, "Food"),
      expense(30.5, "Transport"),
    ]);
    expect(result).toEqual([
      { category: "Rent", total: 10000 },
      { category: "Food", total: 150 },
      { category: "Transport", total: 30.5 },
    ]);
  });

  it("ignores income", () => {
    expect(getCategoryTotals([income(500), expense(20, "Bills")])).toEqual([
      { category: "Bills", total: 20 },
    ]);
  });

  it("puts entries without a category, and old untyped entries, under Other", () => {
    const result = getCategoryTotals([
      expense(5),
      legacy(45),
      expense(1, "Other"),
    ]);
    expect(result).toEqual([{ category: "Other", total: 51 }]);
  });

  it("rounds totals to two decimals", () => {
    expect(
      getCategoryTotals([expense(120.1, "Food"), expense(80.2, "Food")]),
    ).toEqual([{ category: "Food", total: 200.3 }]);
  });

  it("returns an empty list when there is nothing to show", () => {
    expect(getCategoryTotals([])).toEqual([]);
    expect(getCategoryTotals([income(100)])).toEqual([]);
  });

  it("does not change the list it was given", () => {
    const list = [expense(2, "Food"), expense(1, "Rent")];
    const copy = JSON.parse(JSON.stringify(list));
    getCategoryTotals(list);
    expect(list).toEqual(copy);
  });
});
