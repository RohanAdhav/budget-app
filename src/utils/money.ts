import { CURRENCY_SYMBOL } from "../constants/currency";

// Created once and reused: building a formatter on every call would be wasteful.
const inrFormatter = new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

// Presentation only: -430 becomes "-₹430.00" instead of "₹-430".
export const money = (n: number): string => {
  const sign = n < 0 ? "-" : "";
  return `${sign}${CURRENCY_SYMBOL}${inrFormatter.format(Math.abs(n))}`;
};

// Number.EPSILON nudges values like 1.005 (really 1.00499999...) so they round up to 1.01.
export const roundToCents = (n: number): number =>
  Math.round((n + Number.EPSILON) * 100) / 100;

// Commas used as thousand separators: "1,000", "12,500", "1,00,000", "1,234,567.5".
// The last group must have exactly 3 digits, so "12,50" is still a decimal comma.
const GROUPED = /^\d{1,3}(,\d{2,3})*,\d{3}(\.\d+)?$/;

// A plain number: "12", "12.5", ".5", "12.", "-5". This rejects what Number() would
// let through: "Infinity", "0x10" (hex) and "1e3".
const PLAIN = /^-?(\d+\.?\d*|\.\d+)$/;

// Turns what the user typed into a number, or null if it is not a valid amount.
export const parseAmount = (text: string): number | null => {
  const trimmed = text.trim();
  const normalised = GROUPED.test(trimmed)
    ? trimmed.replace(/,/g, "")
    : trimmed.replace(",", ".");
  return PLAIN.test(normalised) ? Number(normalised) : null;
};
