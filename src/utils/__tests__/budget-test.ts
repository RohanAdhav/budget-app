import { getBudgetStatus } from "../budget";

describe("getBudgetStatus", () => {
  it("shows what is left and how much is used", () => {
    expect(getBudgetStatus(250, 1000)).toEqual({
      remaining: 750,
      percentUsed: 25,
      isOver: false,
      isNear: false,
    });
  });

  it("is over when spending passes the limit", () => {
    expect(getBudgetStatus(1200, 1000)).toEqual({
      remaining: -200,
      percentUsed: 100,
      isOver: true,
      isNear: false,
    });
  });

  it("is not over when spending exactly hits the limit", () => {
    expect(getBudgetStatus(1000, 1000)).toEqual({
      remaining: 0,
      percentUsed: 100,
      isOver: false,
      isNear: true,
    });
  });

  it("shows 0% when no limit is set", () => {
    expect(getBudgetStatus(500, 0).percentUsed).toBe(0);
  });

  it("warns from 80% but not below it", () => {
    expect(getBudgetStatus(799, 1000).isNear).toBe(false);
    expect(getBudgetStatus(800, 1000).isNear).toBe(true);
  });

  it("never warns when there is no limit", () => {
    expect(getBudgetStatus(500, 0).isNear).toBe(false);
  });
});
