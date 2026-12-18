
import {
  createSlice,
  nanoid,
  createSelector,
} from "@reduxjs/toolkit";

import { sessionEnded } from "../../app/sessionActions";

const initialState = {
  items: [],
};

const itinerarySlice = createSlice({
  name: "itinerary",
  initialState,

  reducers: {
    activityAdded: {
      reducer(state, action) {
        state.items.push(action.payload);
      },

      prepare(destination, activity, day) {
        return {
          payload: {
            id: nanoid(),
            destinationId: destination.id,
            destinationName: destination.name,
            activityName: activity.name,
            day,
            cost: Number(activity.cost),
            notes: "",
          },
        };
      },
    },

    activityRemoved(state, action) {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    activityMovedUp(state, action) {
      const index = state.items.findIndex(
        (item) => item.id === action.payload
      );

      if (index > 0) {
        const current = state.items[index];

        state.items[index] = state.items[index - 1];
        state.items[index - 1] = current;
      }
    },

    activityMovedDown(state, action) {
      const index = state.items.findIndex(
        (item) => item.id === action.payload
      );

      if (index !== -1 && index < state.items.length - 1) {
        const current = state.items[index];

        state.items[index] = state.items[index + 1];
        state.items[index + 1] = current;
      }
    },

    activityDayChanged(state, action) {
      const { id, day } = action.payload;

      const activity = state.items.find(
        (item) => item.id === id
      );

      if (activity && day >= 1 && day <= 3) {
        activity.day = day;
      }
    },

    activityNotesChanged(state, action) {
      const { id, notes } = action.payload;

      const activity = state.items.find(
        (item) => item.id === id
      );

      if (activity) {
        activity.notes = notes;
      }
    },
  },

  extraReducers: (builder) => {
    builder
      // Clear itinerary when the user logs out.
      .addCase(sessionEnded, () => initialState)

      // Clear itinerary after successful booking.
      .addCase(
        "booking/submitBooking/fulfilled",
        () => initialState
      );
  },
});

export const {
  activityAdded,
  activityRemoved,
  activityMovedUp,
  activityMovedDown,
  activityDayChanged,
  activityNotesChanged,
} = itinerarySlice.actions;

// Basic selector
export const selectItineraryItems = (state) =>
  state.itinerary.items;

// Memoised selector: count activities
export const selectItineraryCount = createSelector(
  [selectItineraryItems],
  (items) => items.length
);

// Memoised selector: group activities by day
export const selectActivitiesByDay = createSelector(
  [selectItineraryItems],
  (items) => ({
    1: items.filter((item) => item.day === 1),
    2: items.filter((item) => item.day === 2),
    3: items.filter((item) => item.day === 3),
  })
);

// Memoised selector: calculate total activity cost
export const selectItineraryCost = createSelector(
  [selectItineraryItems],
  (items) =>
    items.reduce(
      (total, item) => total + Number(item.cost),
      0
    )
);

export default itinerarySlice.reducer;
