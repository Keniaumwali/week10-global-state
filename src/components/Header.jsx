
import { useAuth } from "../context/useAuth";
import { useDispatch, useSelector } from "react-redux";
import {
  currencyChanged,
  selectCurrency,
  selectTheme,
  themeChanged,
} from "../features/preferences/preferencesSlice";

export default function Header() {
  const { user, logout } = useAuth();
  const dispatch = useDispatch();

  const currency = useSelector(selectCurrency);
  const theme = useSelector(selectTheme);

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Rwanda Explorer Trips
        </h2>
        <p className="text-sm text-slate-500">
          Discover Rwanda, one journey at a time.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <select
          aria-label="Select currency"
          value={currency}
          onChange={(event) =>
            dispatch(currencyChanged(event.target.value))
          }
          className="border rounded-lg px-3 py-2 text-sm"
        >
          <option value="RWF">RWF</option>
          <option value="USD">USD</option>
        </select>

        <button
          onClick={() =>
            dispatch(themeChanged(theme === "light" ? "dark" : "light"))
          }
          className="border rounded-lg px-3 py-2 text-sm"
          aria-label="Toggle theme"
        >
          {theme === "light" ? "Dark mode" : "Light mode"}
        </button>

        {user ? (
          <>
            <span className="text-sm text-slate-700">
              {user.name}
            </span>
            <button
              onClick={logout}
              className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm"
            >
              Logout
            </button>
          </>
        ) : (
          <span className="text-sm text-slate-500">
            Guest
          </span>
        )}
      </div>
    </header>
  );
}
