import { describe, it, expect } from "vitest";

import itineraryReducer, {
  activityAdded,
  activityRemoved,
  activityMovedUp,
  activityMovedDown,
  activityDayChanged,
  activityNotesChanged,
  selectItineraryCount,
  selectItineraryCost,
} from "./itinerarySlice";

const destination = {
  id: 1,
  name: "Kigali",
};

const activity = {
  name: "City Tour",
  cost: 25000,
};

describe("itinerarySlice", () => {
  it("adds an activity to the itinerary", () => {
    const action = activityAdded(destination, activity, 1);
    const state = itineraryReducer(undefined, action);

    expect(state.items).toHaveLength(1);
    expect(state.items[0].activityName).toBe("City Tour");
  });

  it("generates unique IDs for activities", () => {
    const first = activityAdded(destination, activity, 1);
    const second = activityAdded(destination, activity, 2);

    expect(first.payload.id).not.toBe(second.payload.id);
  });

  it("removes an activity", () => {
    const action = activityAdded(destination, activity, 1);
    const addedState = itineraryReducer(undefined, action);

    const state = itineraryReducer(
      addedState,
      activityRemoved(action.payload.id)
    );

    expect(state.items).toHaveLength(0);
  });

  it("moves an activity down", () => {
    const first = activityAdded(destination, activity, 1);
    const second = activityAdded(
      { id: 2, name: "Musanze" },
      { name: "Volcano Visit", cost: 50000 },
      1
    );

    let state = itineraryReducer(undefined, first);
    state = itineraryReducer(state, second);

    state = itineraryReducer(
      state,
      activityMovedDown(first.payload.id)
    );

    expect(state.items[1].id).toBe(first.payload.id);
  });

  it("moves an activity up", () => {
    const first = activityAdded(destination, activity, 1);
    const second = activityAdded(
      { id: 2, name: "Musanze" },
      { name: "Volcano Visit", cost: 50000 },
      1
    );

    let state = itineraryReducer(undefined, first);
    state = itineraryReducer(state, second);

    state = itineraryReducer(
      state,
      activityMovedUp(second.payload.id)
    );

    expect(state.items[0].id).toBe(second.payload.id);
  });

  it("changes the activity day", () => {
    const action = activityAdded(destination, activity, 1);
    let state = itineraryReducer(undefined, action);

    state = itineraryReducer(
      state,
      activityDayChanged({
        id: action.payload.id,
        day: 2,
      })
    );

    expect(state.items[0].day).toBe(2);
  });

  it("updates activity notes", () => {
    const action = activityAdded(destination, activity, 1);
    let state = itineraryReducer(undefined, action);

    state = itineraryReducer(
      state,
      activityNotesChanged({
        id: action.payload.id,
        notes: "Visit in the morning",
      })
    );

    expect(state.items[0].notes).toBe("Visit in the morning");
  });

  it("calculates itinerary count and total cost", () => {
    const first = activityAdded(destination, activity, 1);
    const second = activityAdded(
      { id: 2, name: "Musanze" },
      { name: "Volcano Visit", cost: 50000 },
      2
    );

    let state = itineraryReducer(undefined, first);
    state = itineraryReducer(state, second);

    const rootState = {
      itinerary: state,
    };

    expect(selectItineraryCount(rootState)).toBe(2);
    expect(selectItineraryCost(rootState)).toBe(75000);
  });
});