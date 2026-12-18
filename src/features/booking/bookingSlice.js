
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { sessionEnded } from "../../app/sessionActions";

export const submitBooking = createAsyncThunk(
  "booking/submitBooking",
  async (traveller, { rejectWithValue }) => {
    const delay = Math.floor(Math.random() * 1001) + 500;

    await new Promise((resolve) => setTimeout(resolve, delay));

    // Simulate a 20% payment failure rate.
    if (Math.random() < 0.2) {
      return rejectWithValue(
        "Payment failed. Please try again."
      );
    }

    const reference = `RW-${Date.now().toString().slice(-8)}`;

    return {
      reference,
      traveller,
      bookingDate: new Date().toISOString(),
    };
  }
);

const initialState = {
  status: "idle",
  booking: null,
  error: null,
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,

  reducers: {
    bookingReset() {
      return initialState;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(submitBooking.pending, (state) => {
        state.status = "submitting";
        state.error = null;
        state.booking = null;
      })

      .addCase(submitBooking.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.booking = action.payload;
        state.error = null;
      })

      .addCase(submitBooking.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.payload || "Something went wrong.";
      })

      .addCase(sessionEnded, () => initialState);
  },
});

export const { bookingReset } = bookingSlice.actions;

export const selectBookingStatus = (state) =>
  state.booking.status;

export const selectBooking = (state) =>
  state.booking.booking;

export const selectBookingError = (state) =>
  state.booking.error;

export default bookingSlice.reducer;
