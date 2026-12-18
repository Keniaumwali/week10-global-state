
import { configureStore } from "@reduxjs/toolkit";

import preferencesReducer from "../features/preferences/preferencesSlice";
import itineraryReducer from "../features/itinerary/itinerarySlice";
import budgetReducer from "../features/budget/budgetSlice";
import bookingReducer from "../features/booking/bookingSlice";

import {
  loadPersistedState,
  savePersistedState,
} from "../utils/persistence";

export const store = configureStore({
  reducer: {
    preferences: preferencesReducer,
    itinerary: itineraryReducer,
    budget: budgetReducer,
    booking: bookingReducer,
  },

  preloadedState: loadPersistedState(),
});

// Save changes after a short delay to avoid writing
// to local storage after every rapid Redux update.
let saveTimeout;

store.subscribe(() => {
  clearTimeout(saveTimeout);

  saveTimeout = setTimeout(() => {
    savePersistedState(store.getState());
  }, 500);
});
