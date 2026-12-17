import type { Transaction } from "../../types/transaction";
import {
  formatMonth,
  getTransactionsInMonth,
  shiftMonth,
  startOfMonth,
} from "../months";

const at = (y: number, m: number, d: number, h = 12, min = 0): number =>
  new Date(y, m, d, h, min).getTime();

const tx = (id: number, title = "x"): Transaction => ({
  id,
  title,
  amount: 1,
});

describe("startOfMonth", () => {
  it("returns the 1st at midnight of the same month", () => {
    const result = startOfMonth(new Date(2026, 11, 17, 15, 30));
    expect(result.getFullYear()).toBe(2026);
    expect(result.getMonth()).toBe(11);
    expect(result.getDate()).toBe(1);
    expect(result.getHours()).toBe(0);
  });
});

describe("shiftMonth", () => {
  it("moves forward and backward", () => {
    const dec = new Date(2026, 11, 1);
    expect(shiftMonth(dec, -1).getMonth()).toBe(10);
    expect(shiftMonth(dec, -2).getMonth()).toBe(9);
  });

  it("crosses year boundaries", () => {
    const next = shiftMonth(new Date(2026, 11, 1), 1);
    expect([next.getFullYear(), next.getMonth()]).toEqual([2027, 0]);
    const prev = shiftMonth(new Date(2026, 0, 1), -1);
    expect([prev.getFullYear(), prev.getMonth()]).toEqual([2025, 11]);
  });

  it("does not mutate its input", () => {
    const dec = new Date(2026, 11, 1);
    shiftMonth(dec, 3);
    expect(dec.getMonth()).toBe(11);
  });
});

describe("formatMonth", () => {
  it("includes the year and a month name", () => {
    const text = formatMonth(new Date(2026, 11, 1));
    expect(text).toContain("2026");
    expect(text.length).toBeGreaterThan(6);
  });
});

describe("getTransactionsInMonth", () => {
  const dec = new Date(2026, 11, 1);

  it("keeps only entries created in that month", () => {
    const list = [
      tx(at(2026, 10, 30), "nov"),
      tx(at(2026, 11, 5), "dec"),
      tx(at(2027, 0, 2), "jan"),
    ];
    expect(getTransactionsInMonth(list, dec).map((t) => t.title)).toEqual([
      "dec",
    ]);
  });

  it("includes the first and the very last minute of the month", () => {
    const list = [
      tx(new Date(2026, 11, 1, 0, 0, 0).getTime(), "first"),
      tx(new Date(2026, 11, 31, 23, 59, 59).getTime(), "last"),
      tx(new Date(2027, 0, 1, 0, 0, 0).getTime(), "next"),
    ];
    expect(getTransactionsInMonth(list, dec).map((t) => t.title)).toEqual([
      "first",
      "last",
    ]);
  });

  it("does not mix the same month of different years", () => {
    const list = [tx(at(2025, 11, 5), "last year"), tx(at(2026, 11, 5), "now")];
    expect(getTransactionsInMonth(list, dec).map((t) => t.title)).toEqual([
      "now",
    ]);
  });

  it("returns an empty list for an empty month", () => {
    expect(getTransactionsInMonth([], dec)).toEqual([]);
    expect(getTransactionsInMonth([tx(at(2026, 5, 1))], dec)).toEqual([]);
  });
});
