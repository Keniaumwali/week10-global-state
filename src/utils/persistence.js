
const STORAGE_KEY = "rwanda-explorer-state";

export function loadPersistedState() {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);

    if (!serializedState) {
      return undefined;
    }

    const savedState = JSON.parse(serializedState);

    return {
      itinerary: savedState.itinerary ?? { items: [] },
      budget: savedState.budget ?? { totalBudget: 200000 },
      preferences: savedState.preferences ?? {
        theme: "light",
        currency: "RWF",
      },
    };
  } catch (error) {
    console.error("Could not load saved application state:", error);
    return undefined;
  }
}

export function savePersistedState(state) {
  try {
    const stateToSave = {
      itinerary: state.itinerary,
      budget: state.budget,
      preferences: state.preferences,
    };

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(stateToSave)
    );
  } catch (error) {
    console.error("Could not save application state:", error);
  }
}
