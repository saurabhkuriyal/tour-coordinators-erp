"use client";

import { addDays, format } from 'date-fns';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { generateDateRange } from '../utils/generateDateRange';
import { mapDataToGrid } from '../utils/mapDataToGrid';
import CoordinatorRow from './CoordinatorRow';
import DateNavigator from './DateNavigator';

export default function TimelineGrid({ coordinators }) {
  const [startDateStr, setStartDateStr] = useState('2026-05-01');

  // Compute derived state
  const dateRange = useMemo(() => generateDateRange(startDateStr, 10), [startDateStr]);
  const mappedCoordinators = useMemo(() => mapDataToGrid(coordinators, dateRange), [coordinators, dateRange]);

  // Handlers
  const handlePrev = () => {
    const newDate = addDays(new Date(startDateStr), -10);
    setStartDateStr(format(newDate, 'yyyy-MM-dd'));
  };

  const handleNext = () => {
    const newDate = addDays(new Date(startDateStr), 10);
    setStartDateStr(format(newDate, 'yyyy-MM-dd'));
  };

  const handleToday = () => {
    // In a real app we'd use new Date(), but for this static data let's use a fixed date or just the earliest date in data
    // Let's assume today is '2026-05-01' for context of the data.
    setStartDateStr('2026-05-01');
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-8 bg-gray-900/50 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10">

      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
            Tour Schedule
          </h2>
          <p className="text-white/50 mt-1">Gantt visualization for coordinator trips</p>
        </div>

        <div className="flex items-center space-x-2 bg-black/20 p-1.5 rounded-xl border border-white/5">
          <button onClick={handlePrev} className="p-2 hover:bg-white/10 rounded-lg text-white/70 hover:text-white transition-colors">
            <ChevronLeft size={20} />
          </button>

          <button onClick={handleToday} className="flex items-center space-x-2 px-4 py-2 hover:bg-white/10 rounded-lg text-white/70 hover:text-white transition-colors">
            <CalendarDays size={18} />
            <span className="font-medium text-sm">Today</span>
          </button>

          <button onClick={handleNext} className="p-2 hover:bg-white/10 rounded-lg text-white/70 hover:text-white transition-colors">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Grid Container */}
      <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent rounded-2xl border border-white/10 bg-black/20">
        <div className="min-w-[960px]">

          {/* Header Row (Dates) */}
          <div className="flex border-b border-white/10 bg-white/5">
            <div className="w-40 flex-shrink-0 p-4 border-r border-white/10 font-semibold text-white/60 uppercase tracking-wider text-xs flex items-center">
              Coordinator
            </div>
            <div className="flex-1 grid grid-cols-10 gap-2 p-2">
              {dateRange.map((d, i) => (
                <div key={i} className="flex flex-col items-center justify-center p-2 rounded-lg bg-white/5">
                  <span className="text-[10px] uppercase text-white/50 font-bold tracking-widest">{d.dayOfWeek}</span>
                  <span className="text-lg font-semibold text-white">{d.dayOfMonth}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Coordinator Rows */}
          <div className="flex flex-col">
            {mappedCoordinators.map((coord) => (
              <CoordinatorRow key={coord.id} coordinator={coord} />
            ))}
          </div>

        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded bg-red-500/80 border border-red-400" />
          <span className="text-white/70">Ongoing Trip</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded bg-yellow-500/80 border border-yellow-400" />
          <span className="text-white/70">Upcoming Trip</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded bg-green-500/10 border border-green-500/20" />
          <span className="text-white/70">Free / Available</span>
        </div>
      </div>

      {/* Bottom Navigator */}
      <DateNavigator startDateStr={startDateStr} setStartDate={setStartDateStr} />

    </div>
  );
}
