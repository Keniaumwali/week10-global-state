
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  submitBooking,
  selectBookingStatus,
  selectBooking,
  selectBookingError,
} from "./bookingSlice";

import {
  selectItineraryItems,
  selectItineraryCost,
} from "../itinerary/itinerarySlice";

import { selectCurrency } from "../preferences/preferencesSlice";
import { formatCurrency } from "../../utils/currency";

export default function CheckoutPage() {
  const dispatch = useDispatch();

  const activities = useSelector(selectItineraryItems);
  const totalCost = useSelector(selectItineraryCost);
  const currency = useSelector(selectCurrency);

  const status = useSelector(selectBookingStatus);
  const booking = useSelector(selectBooking);
  const error = useSelector(selectBookingError);

  const [traveller, setTraveller] = useState({
    name: "",
    email: "",
  });

  const [reviewing, setReviewing] = useState(false);

  function handleChange(event) {
    setTraveller((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  }

  function handleReview(event) {
    event.preventDefault();

    if (activities.length > 0) {
      setReviewing(true);
    }
  }

  function handleConfirm() {
    dispatch(submitBooking(traveller));
  }

  if (status === "succeeded" && booking) {
    return (
      <main className="p-6 md:p-8">
        <section className="max-w-2xl mx-auto bg-white rounded-xl border p-8 text-center">
          <h1 className="text-3xl font-bold text-emerald-700">
            Booking confirmed!
          </h1>

          <p className="mt-4 text-slate-600">
            Your Rwanda adventure has been booked successfully.
          </p>

          <div className="bg-slate-50 rounded-lg p-5 mt-6">
            <p className="text-sm text-slate-500">
              Booking reference
            </p>
            <p className="text-2xl font-bold mt-2">
              {booking.reference}
            </p>
          </div>

          <p className="mt-4 text-slate-600">
            Thank you, {booking.traveller.name}.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="p-6 md:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <section>
          <h1 className="text-2xl font-bold">
            Booking and Checkout
          </h1>
          <p className="text-slate-500 mt-2">
            Review your trip and complete your booking.
          </p>
        </section>

        <section className="bg-white border rounded-xl p-6">
          <h2 className="text-lg font-bold mb-4">
            Your itinerary
          </h2>

          {activities.length === 0 ? (
            <p className="text-slate-500">
              Your itinerary is empty. Add activities before checkout.
            </p>
          ) : (
            <div className="space-y-3">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex justify-between gap-4 border-b pb-3"
                >
                  <div>
                    <p className="font-medium">
                      {activity.activityName}
                    </p>
                    <p className="text-sm text-slate-500">
                      {activity.destinationName} · Day {activity.day}
                    </p>
                  </div>

                  <p className="font-semibold whitespace-nowrap">
                    {formatCurrency(activity.cost, currency)}
                  </p>
                </div>
              ))}

              <div className="flex justify-between font-bold pt-3">
                <span>Total</span>
                <span>{formatCurrency(totalCost, currency)}</span>
              </div>
            </div>
          )}
        </section>

        {!reviewing ? (
          <form
            onSubmit={handleReview}
            className="bg-white border rounded-xl p-6 space-y-4"
          >
            <h2 className="text-lg font-bold">
              Traveller details
            </h2>

            <div>
              <label htmlFor="traveller-name" className="block text-sm mb-2">
                Full name
              </label>
              <input
                id="traveller-name"
                name="name"
                value={traveller.name}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="traveller-email" className="block text-sm mb-2">
                Email address
              </label>
              <input
                id="traveller-email"
                name="email"
                type="email"
                value={traveller.email}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
                placeholder="Enter your email"
              />
            </div>

            <button
              type="submit"
              disabled={activities.length === 0}
              className="bg-emerald-700 text-white px-5 py-3 rounded-lg disabled:opacity-50"
            >
              Review booking
            </button>
          </form>
        ) : (
          <section className="bg-white border rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-bold">
              Review your booking
            </h2>

            <p>Traveller: <strong>{traveller.name}</strong></p>
            <p>Email: <strong>{traveller.email}</strong></p>
            <p>Total: <strong>{formatCurrency(totalCost, currency)}</strong></p>

            {error && (
              <p role="alert" className="text-red-600">
                {error}
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setReviewing(false)}
                disabled={status === "submitting"}
                className="border px-5 py-3 rounded-lg"
              >
                Go back
              </button>

              <button
                type="button"
                onClick={handleConfirm}
                disabled={status === "submitting"}
                className="bg-emerald-700 text-white px-5 py-3 rounded-lg disabled:opacity-50"
              >
                {status === "submitting" ? "Processing..." : "Confirm booking"}
              </button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
