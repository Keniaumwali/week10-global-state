
import { ArrowRight } from "lucide-react";
import DestinationBrowser from "../features/destinations/DestinationBrowser";

export default function Dashboard() {
  return (
    <main className="p-6 md:p-8 space-y-8">
      <section className="rounded-2xl bg-emerald-950 text-white p-8 md:p-12">
        <p className="text-emerald-300 font-medium mb-3">
          YOUR NEXT ADVENTURE STARTS HERE
        </p>

        <h1 className="text-3xl md:text-5xl font-bold max-w-2xl leading-tight">
          Discover the beauty of Rwanda.
        </h1>

        <p className="text-slate-300 mt-4 max-w-xl">
          Explore amazing destinations, create your itinerary
          and plan your perfect journey.
        </p>

        <button
          onClick={() =>
            document.getElementById("destinations")?.scrollIntoView({
              behavior: "smooth",
            })
          }
          className="mt-6 bg-white text-emerald-950 px-5 py-3 rounded-lg font-semibold flex items-center gap-2"
        >
          Explore destinations
          <ArrowRight size={18} />
        </button>
      </section>

      <div id="destinations">
        <DestinationBrowser />
      </div>
    </main>
  );
}
