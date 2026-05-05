"use client";

import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function CoordinatorRow({ coordinator }) {
  return (
    <div className="flex border-b border-white/10 last:border-0 relative">
      {/* Name Column */}
      <div className="w-40 flex-shrink-0 flex items-center px-4 py-4 border-r border-white/10 bg-white/5 backdrop-blur-sm z-10 sticky left-0">
        <span className="text-white font-medium">{coordinator.name}</span>
      </div>

      {/* Grid Area */}
      <div className="flex-1 grid grid-cols-10 gap-2 p-2 relative min-w-[800px]">
        {/* Render Free Slots */}
        {coordinator.freeSlots.map((slot, i) => (
          <div
            key={`free-${i}`}
            style={{ gridColumn: slot.colIndex }}
            className="h-12 bg-green-500/10 rounded-lg border border-green-500/20"
          ></div>
        ))}

        {/* Render Trips */}
        {coordinator.trips.map((trip, i) => {
          const isOngoing = trip.status === 'ongoing';
          const bgColor = isOngoing ? 'bg-red-500/80' : 'bg-yellow-500/80';
          const borderColor = isOngoing ? 'border-red-400' : 'border-yellow-400';
          const textColor = isOngoing ? 'text-white' : 'text-yellow-950';

          return (
            <motion.div
              key={`trip-${i}`}
              style={{
                gridColumnStart: trip.startCol,
                gridColumnEnd: trip.endCol,
              }}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              whileHover={{ scale: 1.02, boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}
              className={clsx(
                'h-12 flex items-center px-3 rounded-lg border shadow-sm cursor-pointer overflow-hidden z-10',
                bgColor,
                borderColor
              )}
            >
              <span className={clsx('text-sm font-semibold truncate', textColor)}>
                {trip.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
