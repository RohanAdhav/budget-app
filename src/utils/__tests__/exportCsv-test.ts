import { escapeCell,toCsv } from "../exportCsv";

describe("escapeCell", () => {
  it("leaves plain text alone", () => {
    expect(escapeCell("Lunch")).toBe("Lunch");
  });
  it("wraps text that has a comma", () => {
    expect(escapeCell("Dinner, with friends")).toBe('"Dinner, with friends"');
  });
  it("doubles quotes inside text", () => {
    expect(escapeCell('He said "hi"')).toBe('"He said ""hi"""');
  });
});

describe("toCsv", () => {
  it("writes a header and one row per entry", () => {
    const csv = toCsv([
      { id: Date.UTC(2026, 11, 17), title: "Lunch, office", amount: 250, type: "expense", category: "Food" },
    ]);
    expect(csv).toBe(
      'Date,Title,Type,Category,Amount\n2026-12-17,"Lunch, office",expense,Food,250'
    );
  });
});