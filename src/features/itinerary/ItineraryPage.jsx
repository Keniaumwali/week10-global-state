
import { useDispatch, useSelector } from "react-redux";
import { ArrowUp, ArrowDown, Trash2 } from "lucide-react";

import {
  activityRemoved,
  activityMovedUp,
  activityMovedDown,
  activityDayChanged,
  activityNotesChanged,
  selectActivitiesByDay,
  selectItineraryCount,
  selectItineraryCost,
} from "./itinerarySlice";

import { formatCurrency } from "../../utils/currency";
import { selectCurrency } from "../preferences/preferencesSlice";

export default function ItineraryPage() {
  const dispatch = useDispatch();

  const activitiesByDay = useSelector(selectActivitiesByDay);
  const activityCount = useSelector(selectItineraryCount);
  const totalCost = useSelector(selectItineraryCost);
  const currency = useSelector(selectCurrency);

  const days = [1, 2, 3];

  return (
    <main className="p-6 md:p-8 space-y-6">
      <section>
        <h1 className="text-3xl font-bold text-slate-900">
          My Itinerary
        </h1>

        <p className="text-slate-500 mt-2">
          Organise your Rwanda adventure across three days.
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-slate-500">
            Planned activities
          </p>

          <p className="text-2xl font-bold mt-2">
            {activityCount}
          </p>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-slate-500">
            Total activity cost
          </p>

          <p className="text-2xl font-bold mt-2">
            {formatCurrency(totalCost, currency)}
          </p>
        </div>
      </section>

      <section className="space-y-5">
        {days.map((day) => {
          const activities = activitiesByDay[day];

          return (
            <div
              key={day}
              className="bg-white border rounded-xl p-5"
            >
              <h2 className="text-xl font-semibold mb-4">
                Day {day}
              </h2>

              {activities.length === 0 ? (
                <p className="text-sm text-slate-400 py-3">
                  No activities planned for this day.
                </p>
              ) : (
                <div className="space-y-4">
                  {activities.map((activity) => (
                    <article
                      key={activity.id}
                      className="border rounded-lg p-4"
                    >
                      <div className="flex flex-wrap justify-between gap-3">
                        <div>
                          <h3 className="font-semibold">
                            {activity.activityName}
                          </h3>

                          <p className="text-sm text-slate-500 mt-1">
                            {activity.destinationName}
                          </p>

                          <p className="text-sm font-medium text-emerald-700 mt-2">
                            {formatCurrency(activity.cost, currency)}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              dispatch(activityMovedUp(activity.id))
                            }
                            aria-label={`Move ${activity.activityName} up`}
                            className="border rounded-lg p-2 hover:bg-slate-100"
                          >
                            <ArrowUp size={17} />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              dispatch(activityMovedDown(activity.id))
                            }
                            aria-label={`Move ${activity.activityName} down`}
                            className="border rounded-lg p-2 hover:bg-slate-100"
                          >
                            <ArrowDown size={17} />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              dispatch(activityRemoved(activity.id))
                            }
                            aria-label={`Remove ${activity.activityName}`}
                            className="border border-red-200 text-red-600 rounded-lg p-2 hover:bg-red-50"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </div>

                      <div className="mt-4">
                        <label className="block text-sm font-medium mb-2">
                          Move to another day
                        </label>

                        <select
                          value={activity.day}
                          onChange={(event) =>
                            dispatch(
                              activityDayChanged({
                                id: activity.id,
                                day: Number(event.target.value),
                              })
                            )
                          }
                          className="border rounded-lg px-3 py-2 text-sm"
                        >
                          {days.map((option) => (
                            <option key={option} value={option}>
                              Day {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="mt-4">
                        <label
                          htmlFor={`notes-${activity.id}`}
                          className="block text-sm font-medium mb-2"
                        >
                          Activity notes
                        </label>

                        <textarea
                          id={`notes-${activity.id}`}
                          value={activity.notes}
                          onChange={(event) =>
                            dispatch(
                              activityNotesChanged({
                                id: activity.id,
                                notes: event.target.value,
                              })
                            )
                          }
                          placeholder="Add your notes..."
                          rows={2}
                          className="w-full border rounded-lg p-3 text-sm"
                        />
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </main>
  );
}
