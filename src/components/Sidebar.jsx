
import {
  Compass,
  LayoutDashboard,
  Map,
  Wallet,
  CalendarDays,
  Settings,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Destinations", icon: Compass },
  { label: "My Itinerary", icon: CalendarDays },
  { label: "Budget", icon: Wallet },
  { label: "Bookings", icon: Map },
  { label: "Settings", icon: Settings },
];

export default function Sidebar({
  activePage,
  onNavigate,
}) {
  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white p-6 hidden md:flex flex-col">
      <div className="mb-10">
        <h1 className="text-2xl font-bold">
          Rwanda Explorer
        </h1>

        <p className="text-sm text-slate-400">
          Plan your next adventure
        </p>
      </div>

      <nav className="space-y-2">
        {navigation.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            onClick={() => onNavigate(label)}
            aria-current={activePage === label ? "page" : undefined}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition ${
              activePage === label
                ? "bg-emerald-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            <Icon size={19} />
            {label}
          </button>
        ))}
      </nav>

      <div className="mt-auto text-xs text-slate-500">
        Rwanda Explorer Trips © 2026
      </div>
    </aside>
  );
}
