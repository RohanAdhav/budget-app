import { money, parseAmount, roundToCents } from "../money";

describe("money (display)", () => {
  it.each([
    [0, "₹0.00"],
    [5, "₹5.00"],
    [999.9, "₹999.90"],
    [1000, "₹1,000.00"],
    [100000, "₹1,00,000.00"],
    [1234567.5, "₹12,34,567.50"],
  ])("formats %p as %p", (input, expected) => {
    expect(money(input)).toBe(expected);
  });

  it("puts the minus sign before the currency symbol", () => {
    expect(money(-430)).toBe("-₹430.00");
    expect(money(-123456.5)).toBe("-₹1,23,456.50");
  });
});

describe("roundToCents", () => {
  it("removes floating point noise", () => {
    expect(roundToCents(0.1 + 0.2)).toBe(0.3);
    expect(roundToCents(120.1 + 80.2)).toBe(200.3);
  });

  it("rounds half a paisa up", () => {
    expect(roundToCents(1.005)).toBe(1.01);
    expect(roundToCents(2.675)).toBe(2.68);
  });

  it("keeps whole numbers and two decimals unchanged", () => {
    expect(roundToCents(7)).toBe(7);
    expect(roundToCents(12.34)).toBe(12.34);
  });
});

describe("parseAmount", () => {
  it("reads plain numbers", () => {
    expect(parseAmount("12")).toBe(12);
    expect(parseAmount("12.5")).toBe(12.5);
    expect(parseAmount("  7.25  ")).toBe(7.25);
    expect(parseAmount(".5")).toBe(0.5);
  });

  it("accepts a decimal comma", () => {
    expect(parseAmount("12,5")).toBe(12.5);
    expect(parseAmount("12,50")).toBe(12.5);
  });

  it("treats commas as thousand separators when the groups look like money", () => {
    expect(parseAmount("1,000")).toBe(1000);
    expect(parseAmount("12,500")).toBe(12500);
    expect(parseAmount("1,00,000")).toBe(100000);
    expect(parseAmount("1,234,567.5")).toBe(1234567.5);
  });

  it("returns null for empty or non numeric text", () => {
    expect(parseAmount("")).toBeNull();
    expect(parseAmount("   ")).toBeNull();
    expect(parseAmount("abc")).toBeNull();
    expect(parseAmount("12abc")).toBeNull();
    expect(parseAmount("1.2.3")).toBeNull();
  });

  it("rejects values that JavaScript's Number() would accept but are not money", () => {
    expect(parseAmount("Infinity")).toBeNull();
    expect(parseAmount("-Infinity")).toBeNull();
    expect(parseAmount("0x10")).toBeNull();
    expect(parseAmount("1e3")).toBeNull();
  });

  it("still parses negatives so the form can reject them as not > 0", () => {
    expect(parseAmount("-5")).toBe(-5);
  });
});
