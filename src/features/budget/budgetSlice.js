
import { createSlice, createSelector } from "@reduxjs/toolkit";
import { selectItineraryItems } from "../itinerary/itinerarySlice";

const initialState = {
  totalBudget: 200000,
};

const budgetSlice = createSlice({
  name: "budget",
  initialState,

  reducers: {
    budgetChanged(state, action) {
      const amount = Number(action.payload);

      if (Number.isFinite(amount) && amount >= 0) {
        state.totalBudget = amount;
      }
    },
  },
});

export const { budgetChanged } = budgetSlice.actions;

// Basic selector
export const selectTotalBudget = (state) =>
  state.budget.totalBudget;

// Memoised selector: calculate total planned spending
export const selectTotalSpending = createSelector(
  [selectItineraryItems],
  (items) =>
    items.reduce(
      (total, item) => total + Number(item.cost),
      0
    )
);

// Memoised selector: remaining budget
export const selectRemainingBudget = createSelector(
  [selectTotalBudget, selectTotalSpending],
  (budget, spending) => budget - spending
);

// Memoised selector: check if spending exceeds budget
export const selectIsOverBudget = createSelector(
  [selectRemainingBudget],
  (remaining) => remaining < 0
);

// Memoised selector: calculate percentage used
export const selectBudgetPercentage = createSelector(
  [selectTotalBudget, selectTotalSpending],
  (budget, spending) =>
    budget > 0 ? (spending / budget) * 100 : 0
);

export default budgetSlice.reducer;
