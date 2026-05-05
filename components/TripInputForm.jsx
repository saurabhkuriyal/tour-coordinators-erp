"use client";

import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, GripHorizontal, Plus, Type, X } from 'lucide-react';
import { useState } from 'react';
import coordinatorsData from '../data/coordinators.json';

export default function TripInputForm() {
  const [tripName, setTripName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedCoordinators, setSelectedCoordinators] = useState([]);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  // Filter out already selected coordinators
  const availableCoordinators = coordinatorsData.coordinators.filter(
    (c) => !selectedCoordinators.find((sc) => sc.id === c.id)
  );

  const handleDragStart = (e, coordinator) => {
    e.dataTransfer.setData("application/json", JSON.stringify(coordinator));
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDraggingOver(false);
    const data = e.dataTransfer.getData("application/json");
    if (data) {
      try {
        const coordinator = JSON.parse(data);
        if (!selectedCoordinators.find((c) => c.id === coordinator.id)) {
          setSelectedCoordinators([...selectedCoordinators, coordinator]);
        }
      } catch (err) {
        console.error("Failed to parse dropped data");
      }
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setIsDraggingOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDraggingOver(false);
  };

  const removeCoordinator = (id) => {
    setSelectedCoordinators(selectedCoordinators.filter((c) => c.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!tripName || !startDate || !endDate || selectedCoordinators.length === 0) {
      alert("Please fill all fields and assign at least one coordinator.");
      return;
    }
    console.log("New Trip Created:", {
      tripName,
      startDate,
      endDate,
      coordinators: selectedCoordinators
    });
    // Implement actual submission logic here, e.g., POST to API

    // Reset form after submission
    setTripName("");
    setStartDate("");
    setEndDate("");
    setSelectedCoordinators([]);
  };

  return (
    <div className="w-full mt-6 p-4 md:p-5 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl">
      <div className="flex flex-col lg:flex-row gap-5 items-stretch">

        {/* Left Section: Inputs & Dropzone */}
        <div className="flex-1 flex flex-col gap-4">

          {/* Inputs Row */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative group">
              <Type size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-blue-400 transition-colors" />
              <input
                type="text"
                value={tripName}
                onChange={(e) => setTripName(e.target.value)}
                placeholder="Trip Name..."
                className="w-full pl-9 pr-3 py-2.5 bg-black/20 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:bg-white/5 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:w-[320px]">
              <div className="flex-1 relative group">
                <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-emerald-400 transition-colors pointer-events-none" />
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full pl-9 pr-2 py-2.5 bg-black/20 border border-white/10 rounded-xl text-sm text-white/80 focus:bg-white/5 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:opacity-50"
                />
              </div>
              <div className="flex-1 relative group">
                <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-emerald-400 transition-colors pointer-events-none" />
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full pl-9 pr-2 py-2.5 bg-black/20 border border-white/10 rounded-xl text-sm text-white/80 focus:bg-white/5 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:opacity-50"
                />
              </div>
            </div>
          </div>

          {/* Drop Zone */}
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`flex-1 min-h-[60px] p-2.5 rounded-xl border border-dashed transition-all duration-300 flex flex-wrap gap-2 items-center relative overflow-hidden
              ${isDraggingOver ? 'border-emerald-500/50 bg-emerald-500/10' :
                selectedCoordinators.length > 0 ? 'border-white/20 bg-white/5' : 'border-white/10 bg-black/20 hover:bg-white/5'
              }
            `}
          >
            {selectedCoordinators.length === 0 ? (
              <div className="absolute inset-0 flex items-center justify-center text-white/30 pointer-events-none gap-2">
                <Plus size={16} className={isDraggingOver ? 'animate-bounce text-emerald-400' : ''} />
                <span className="text-sm font-medium">Drag & drop staff here</span>
              </div>
            ) : (
              <AnimatePresence>
                {selectedCoordinators.map((coord) => (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 5 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: -5 }}
                    key={coord.id}
                    className="flex items-center gap-1.5 bg-white/10 text-white px-2.5 py-1.5 rounded-lg border border-white/10 backdrop-blur-md"
                  >
                    <div className="w-5 h-5 rounded-full bg-blue-500/30 flex items-center justify-center text-[10px] font-bold text-blue-200">
                      {coord.name.charAt(0)}
                    </div>
                    <span className="font-medium text-xs">{coord.name}</span>
                    <button
                      onClick={() => removeCoordinator(coord.id)}
                      className="ml-1 p-0.5 text-white/40 hover:text-red-400 hover:bg-white/10 rounded-md transition-colors"
                      title="Remove"
                    >
                      <X size={12} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>

        {/* Right Section: Draggable Staff & Button */}
        <div className="w-full lg:w-72 flex flex-col gap-3 bg-black/20 rounded-xl p-3 border border-white/5">
          <div className="flex items-center justify-between px-1">
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Available Staff</span>
          </div>

          <div className="flex-1 flex flex-wrap gap-2 overflow-y-auto max-h-[64px] custom-scrollbar content-start">
            <AnimatePresence>
              {availableCoordinators.length === 0 ? (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs text-white/30 italic w-full text-center py-2"
                >
                  All assigned
                </motion.span>
              ) : (
                availableCoordinators.map((coord) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    key={coord.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, coord)}
                    className="bg-white/5 hover:bg-white/10 border border-white/10 px-2 py-1.5 rounded-lg cursor-grab active:cursor-grabbing hover:border-blue-500/30 transition-all flex items-center gap-1.5 group"
                  >
                    <GripHorizontal size={10} className="text-white/20 group-hover:text-blue-400" />
                    <span className="font-medium text-xs text-white/80 group-hover:text-white">{coord.name}</span>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full py-2 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white rounded-lg text-sm font-semibold transition-all shadow-lg active:scale-[0.98]"
          >
            Create Trip
          </button>
        </div>

      </div>
    </div>
  );
}
