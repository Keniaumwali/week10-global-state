
import { useState } from "react";
import { useSelector } from "react-redux";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import LoginPage from "./pages/LoginPage";
import ItineraryPage from "./features/itinerary/ItineraryPage";
import BudgetPage from "./features/budget/BudgetPage";
import CheckoutPage from "./features/booking/CheckoutPage";

import { useAuth } from "./context/useAuth";
import { selectTheme } from "./features/preferences/preferencesSlice";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const { user } = useAuth();
  const theme = useSelector(selectTheme);

  return (
    <div className={`${theme === "dark" ? "dark" : ""} min-h-screen bg-slate-50 flex`}>
      {user && (
        <Sidebar
          activePage={activePage}
          onNavigate={setActivePage}
        />
      )}

      <div className="flex-1 min-w-0">
        <Header />

        {!user ? (
          <LoginPage
            onLoginSuccess={() => setActivePage("Dashboard")}
          />
        ) : (
          <>
            {activePage === "Dashboard" && <Dashboard />}
            {activePage === "My Itinerary" && <ItineraryPage />}
            {activePage === "Budget" && <BudgetPage />}
            {activePage === "Bookings" && <CheckoutPage />}

            {![
              "Dashboard",
              "My Itinerary",
              "Budget",
              "Bookings",
            ].includes(activePage) && (
              <main className="p-8">
                <h1 className="text-2xl font-bold">{activePage}</h1>
                <p className="text-slate-500 mt-2">
                  This section will be developed in a later phase.
                </p>
              </main>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
