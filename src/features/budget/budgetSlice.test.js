import { describe, it, expect } from "vitest";

import budgetReducer, {
  budgetChanged,
  selectTotalSpending,
  selectRemainingBudget,
  selectIsOverBudget,
  selectBudgetPercentage,
} from "./budgetSlice";

const createState = (totalBudget, items) => ({
  budget: { totalBudget },
  itinerary: { items },
});

const activities = [
  { id: "1", cost: 50000 },
  { id: "2", cost: 30000 },
];

describe("budgetSlice", () => {
  it("starts with a default budget of 200000 RWF", () => {
    const state = budgetReducer(undefined, { type: "unknown" });

    expect(state.totalBudget).toBe(200000);
  });

  it("updates the total budget", () => {
    const state = budgetReducer(
      undefined,
      budgetChanged(300000)
    );

    expect(state.totalBudget).toBe(300000);
  });

  it("calculates total itinerary spending", () => {
    const state = createState(200000, activities);

    expect(selectTotalSpending(state)).toBe(80000);
  });

  it("calculates the remaining budget", () => {
    const state = createState(200000, activities);

    expect(selectRemainingBudget(state)).toBe(120000);
  });

  it("detects when spending exceeds the budget", () => {
    const state = createState(70000, activities);

    expect(selectIsOverBudget(state)).toBe(true);
  });

  it("detects when spending is within the budget", () => {
    const state = createState(200000, activities);

    expect(selectIsOverBudget(state)).toBe(false);
  });

  it("calculates the budget percentage", () => {
    const state = createState(200000, activities);

    expect(selectBudgetPercentage(state)).toBe(40);
  });

  it("does not allow a negative budget", () => {
    const state = budgetReducer(
      undefined,
      budgetChanged(-5000)
    );

    expect(state.totalBudget).toBe(200000);
  });
});
