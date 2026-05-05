"use client";

import React, { useState } from 'react';
import { Calendar, User, Type, X, Plus, GripVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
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
    console.log({
      tripName,
      startDate,
      endDate,
      coordinators: selectedCoordinators
    });
    // Implement actual submission logic here
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8 bg-white/80 backdrop-blur-md rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20">
      <div className="mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent tracking-tight">
          Create New Trip
        </h2>
        <p className="text-gray-500 mt-2 text-sm font-medium">Enter trip details and easily assign staff by dragging them into the selection box.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Left Side: Form Elements */}
        <div className="flex-1 space-y-6">
          {/* Trip Name */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
              <Type size={16} className="text-blue-500" />
              Trip Name
            </label>
            <input
              type="text"
              value={tripName}
              onChange={(e) => setTripName(e.target.value)}
              placeholder="e.g. Summer Valley Expedition"
              className="w-full px-4 py-3 rounded-xl bg-gray-50/50 border border-gray-200 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 font-medium text-gray-700"
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <Calendar size={16} className="text-indigo-500" />
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-gray-50/50 border border-gray-200 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium text-gray-700"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <Calendar size={16} className="text-rose-500" />
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-gray-50/50 border border-gray-200 focus:bg-white focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 outline-none transition-all font-medium text-gray-700"
              />
            </div>
          </div>

          {/* Coordinators Drop Zone */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
              <User size={16} className="text-violet-500" />
              Assigned Coordinators
            </label>
            
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`w-full min-h-[140px] p-4 rounded-xl border-2 border-dashed transition-all duration-200
                ${isDraggingOver ? 'border-violet-500 bg-violet-50' : 
                  selectedCoordinators.length > 0 ? 'border-violet-200 bg-violet-50/30' : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                }
                flex flex-wrap gap-3 items-start relative overflow-hidden`}
            >
              {selectedCoordinators.length === 0 ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 pointer-events-none">
                  <div className={`p-3 rounded-full mb-3 transition-colors duration-200 ${isDraggingOver ? 'bg-violet-100 text-violet-500' : 'bg-gray-100'}`}>
                    <Plus size={24} className={isDraggingOver ? 'animate-bounce' : ''} />
                  </div>
                  <span className="text-sm font-medium">Drag & drop coordinators here</span>
                </div>
              ) : (
                <AnimatePresence>
                  {selectedCoordinators.map((coord) => (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: -10 }}
                      key={coord.id}
                      className="flex items-center gap-2 bg-white text-violet-900 px-3 py-2 rounded-lg shadow-[0_2px_10px_rgb(0,0,0,0.06)] border border-violet-100 group"
                    >
                      <div className="w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center text-xs font-bold text-violet-600">
                        {coord.name.charAt(0)}
                      </div>
                      <span className="font-semibold text-sm">{coord.name}</span>
                      <button
                        onClick={() => removeCoordinator(coord.id)}
                        className="ml-1 p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                        title="Remove"
                      >
                        <X size={14} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </div>
          
          <div className="pt-4">
            <button
              onClick={handleSubmit}
              className="w-full py-4 px-6 bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 text-white rounded-xl font-semibold transition-all shadow-[0_4px_20px_rgb(0,0,0,0.15)] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              Create Trip
            </button>
          </div>
        </div>

        {/* Right Side: Available Coordinators */}
        <div className="w-full md:w-72 shrink-0">
          <div className="bg-gray-50/80 backdrop-blur-sm rounded-2xl p-5 border border-gray-100 h-full shadow-inner">
            <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2 uppercase tracking-wider">
              <User size={16} className="text-gray-500" />
              Available Staff
            </h3>
            
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence>
                {availableCoordinators.length === 0 ? (
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm text-gray-500 font-medium text-center py-8 bg-white/50 rounded-xl border border-dashed border-gray-200"
                  >
                    All staff assigned
                  </motion.p>
                ) : (
                  availableCoordinators.map((coord) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      key={coord.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, coord)}
                      className="bg-white p-3 rounded-xl border border-gray-200 shadow-[0_2px_8px_rgb(0,0,0,0.04)] cursor-grab active:cursor-grabbing hover:border-violet-300 hover:shadow-md transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-100 to-purple-50 text-violet-600 flex items-center justify-center font-bold shadow-sm border border-violet-100/50">
                          {coord.name.charAt(0)}
                        </div>
                        <div>
                          <span className="font-semibold text-gray-700 block">{coord.name}</span>
                          <span className="text-xs text-gray-400 font-medium block">Staff ID: {coord.id}</span>
                        </div>
                      </div>
                      <GripVertical size={16} className="text-gray-300 group-hover:text-violet-400 transition-colors" />
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
