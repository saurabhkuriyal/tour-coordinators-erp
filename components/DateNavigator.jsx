"use client";

import React from 'react';
import { format, getDaysInMonth, startOfMonth, addDays } from 'date-fns';
import clsx from 'clsx';
import { motion } from 'framer-motion';

export default function DateNavigator({ startDateStr, setStartDate }) {
  // Parse current date to get its month
  const currentDate = new Date(startDateStr);
  const monthStart = startOfMonth(currentDate);
  const daysInMonth = getDaysInMonth(currentDate);

  const monthDays = Array.from({ length: daysInMonth }, (_, i) => {
    return addDays(monthStart, i);
  });

  return (
    <div className="mt-8 flex flex-col items-center">
      <h3 className="text-white/70 text-sm mb-3 uppercase tracking-wider font-semibold">
        {format(monthStart, 'MMMM yyyy')} Navigator
      </h3>
      <div className="flex overflow-x-auto max-w-full pb-4 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent space-x-2 px-4">
        {monthDays.map((day, i) => {
          const dayStr = format(day, 'yyyy-MM-dd');
          const isSelected = dayStr === startDateStr;

          return (
            <motion.button
              key={i}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setStartDate(dayStr)}
              className={clsx(
                'flex flex-col items-center justify-center w-12 h-14 rounded-xl border transition-colors flex-shrink-0',
                isSelected
                  ? 'bg-blue-600/80 border-blue-400 text-white shadow-lg shadow-blue-500/20'
                  : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white'
              )}
            >
              <span className="text-xs font-medium uppercase">{format(day, 'EEE')}</span>
              <span className="text-lg font-bold">{format(day, 'd')}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
