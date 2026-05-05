"use client";

import TimelineGrid from '../components/TimelineGrid';
import TripInputForm from '../components/TripInputForm';
import coordinatorsData from '../data/coordinators.json';
// tripsData is provided in data/trips.json but coordinators.json has enough data 
// inside its "trips" array to render the Gantt chart according to the prompt constraints.
// The prompt specified we "Use busyDates to render bars", which are inside coordinators.json.

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white p-4 md:p-10 font-sans selection:bg-blue-500/30 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-600/20 blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            Coordinator <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Timeline</span>
          </h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Manage and visualize trip schedules across all your coordinators in a beautiful, interactive 10-day Gantt view.
          </p>
        </div>

        <TimelineGrid coordinators={coordinatorsData.coordinators} />
        <TripInputForm />
      </div>
    </main>
  );
}
