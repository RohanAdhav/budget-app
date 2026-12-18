import { filterByTitle } from "../search";

const items = [
  { id: 1, title: "Lunch", amount: 100 },
  { id: 2, title: "Dinner", amount: 200 },
];

describe("filterByTitle", () => {
  it("returns everything for an empty query", () => {
    expect(filterByTitle(items, "  ")).toEqual(items);
  });
  it("matches part of a title, ignoring case",()=>{
    expect(filterByTitle(items,"DIN")).toEqual([items[1]]);
  })
  it("returns nothing when no title matches",()=>{
    expect(filterByTitle(items,"xyz")).toEqual([]);
  })
});