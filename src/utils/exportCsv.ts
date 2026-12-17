import { Transaction } from "../types/transaction";

export const escapeCell = (value: string): string => {
  const needsQuotes = /[",\n\r]/.test(value);
  return needsQuotes ? `"${value.replace(/"/g, '""')}"` : value;
};

export const toCsv = (transactions: Transaction[]): string => {
  const header = ["Date", "Title", "Type", "Category", "Amount"];
  const rows = transactions.map((t) => [
    new Date(t.id).toISOString().slice(0, 10),
    t.title,
    t.type ?? "expense",
    t.category ?? "Other",
    String(t.amount),
  ]);
  const lines = [header, ...rows].map((row) => row.map(escapeCell).join(","));
  return lines.join("\n");
};
