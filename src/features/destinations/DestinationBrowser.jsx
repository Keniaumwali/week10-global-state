
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { MapPin, Search, Plus } from "lucide-react";

import { useDestinations } from "./useDestinations";
import { activityAdded } from "../itinerary/itinerarySlice";
import { formatCurrency } from "../../utils/currency";
import { selectCurrency } from "../preferences/preferencesSlice";

export default function DestinationBrowser() {
  const { data, isLoading, isError, error } = useDestinations();

  const dispatch = useDispatch();
  const currency = useSelector(selectCurrency);

  const [search, setSearch] = useState("");
  const [selectedDays, setSelectedDays] = useState({});

  const [searchParams, setSearchParams] = useSearchParams();

  const selectedType = searchParams.get("type") || "All";
  const selectedProvince = searchParams.get("province") || "All";

  const types = useMemo(
    () => [
      "All",
      ...new Set((data || []).map((item) => item.type)),
    ],
    [data]
  );

  const provinces = useMemo(
    () => [
      "All",
      ...new Set((data || []).map((item) => item.province)),
    ],
    [data]
  );

  const filteredDestinations = useMemo(() => {
    return (data || []).filter((destination) => {
      const matchesSearch =
        destination.name.toLowerCase().includes(search.toLowerCase()) ||
        destination.province.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        selectedType === "All" || destination.type === selectedType;

      const matchesProvince =
        selectedProvince === "All" ||
        destination.province === selectedProvince;

      return matchesSearch && matchesType && matchesProvince;
    });
  }, [data, search, selectedType, selectedProvince]);

  function updateFilter(key, value) {
    const next = new URLSearchParams(searchParams);

    if (value === "All") {
      next.delete(key);
    } else {
      next.set(key, value);
    }

    setSearchParams(next);
  }

  function handleAddActivity(destination, activity) {
    const dayKey = `${destination.id}-${activity.name}`;
    const day = selectedDays[dayKey] || 1;

    dispatch(activityAdded(destination, activity, day));
  }

  if (isLoading) {
    return (
      <p className="p-8" role="status">
        Loading destinations...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="p-8 text-red-600" role="alert">
        {error.message}
      </p>
    );
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">
          Explore Rwanda
        </h2>

        <p className="text-slate-500 mt-1">
          Find your next travel destination.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="relative">
          <Search
            className="absolute left-3 top-3 text-slate-400"
            size={19}
          />

          <input
            type="search"
            aria-label="Search destinations"
            placeholder="Search destinations..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full border rounded-lg py-3 pl-10 pr-4"
          />
        </div>

        <select
          aria-label="Filter by destination type"
          value={selectedType}
          onChange={(event) =>
            updateFilter("type", event.target.value)
          }
          className="border rounded-lg px-4 py-3"
        >
          {types.map((type) => (
            <option key={type} value={type}>
              {type === "All" ? "All types" : type}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by province"
          value={selectedProvince}
          onChange={(event) =>
            updateFilter("province", event.target.value)
          }
          className="border rounded-lg px-4 py-3"
        >
          {provinces.map((province) => (
            <option key={province} value={province}>
              {province === "All" ? "All provinces" : province}
            </option>
          ))}
        </select>
      </div>

      <p className="text-sm text-slate-500">
        Showing {filteredDestinations.length} destinations
      </p>

      {filteredDestinations.length === 0 ? (
        <p className="text-slate-500 py-8" role="status">
          No destinations found. Try another search or filter.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredDestinations.map((destination) => (
            <article
              key={destination.id}
              className="bg-white border rounded-xl p-5 shadow-sm"
            >
              <div className="flex justify-between items-start gap-3">
                <div>
                  <span className="text-xs font-semibold text-emerald-700">
                    {destination.type}
                  </span>

                  <h3 className="text-xl font-bold mt-2">
                    {destination.name}
                  </h3>
                </div>

                <MapPin className="text-emerald-700" />
              </div>

              <p className="text-sm text-slate-500 mt-2">
                {destination.province}
              </p>

              <p className="text-sm text-slate-600 mt-3">
                {destination.description}
              </p>

              <div className="mt-4 border-t pt-3">
                <p className="text-sm font-semibold mb-3">
                  Available activities: {destination.activities.length}
                </p>

                <div className="space-y-4">
                  {destination.activities.map((activity) => {
                    const dayKey = `${destination.id}-${activity.name}`;

                    return (
                      <div
                        key={activity.name}
                        className="border-b last:border-0 pb-3"
                      >
                        <p className="text-sm font-medium">
                          {activity.name}
                        </p>

                        <p className="text-sm text-slate-500 mt-1">
                          {formatCurrency(activity.cost, currency)}
                        </p>

                        <div className="flex flex-wrap items-center gap-2 mt-3">
                          <select
                            aria-label={`Choose day for ${activity.name}`}
                            value={selectedDays[dayKey] || 1}
                            onChange={(event) =>
                              setSelectedDays((previous) => ({
                                ...previous,
                                [dayKey]: Number(event.target.value),
                              }))
                            }
                            className="border rounded-lg px-2 py-2 text-sm"
                          >
                            <option value={1}>Day 1</option>
                            <option value={2}>Day 2</option>
                            <option value={3}>Day 3</option>
                          </select>

                          <button
                            type="button"
                            onClick={() =>
                              handleAddActivity(destination, activity)
                            }
                            className="bg-emerald-700 text-white px-3 py-2 rounded-lg text-sm hover:bg-emerald-800 flex items-center gap-2"
                          >
                            <Plus size={16} />
                            Add to itinerary
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
