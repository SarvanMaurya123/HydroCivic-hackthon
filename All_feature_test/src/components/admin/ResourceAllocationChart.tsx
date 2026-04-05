"use client";

import React from "react";

const ResourceAllocationChart = () => {
  return (
    <div className="bg-white dark:bg-stone-900 p-10 rounded-3xl shadow-[0_24px_40px_rgba(27,28,28,0.06)] border border-stone-100 dark:border-stone-800 flex flex-col h-full overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h2 className="text-3xl font-black font-headline text-on-surface leading-none tracking-tighter">
            Resource Allocation vs. Reports
          </h2>
          <p className="text-[10px] text-stone-400 font-black uppercase tracking-widest mt-2 leading-[1.6]">
            Tracking response capacity against reported infrastructure failures.
          </p>
        </div>
        <div className="flex bg-stone-100 dark:bg-stone-800 p-1 rounded-xl shadow-inner group">
          <button className="px-6 py-2 bg-white dark:bg-stone-900 text-on-surface rounded-lg shadow-md text-[10px] font-black uppercase tracking-widest transition-all">
            7 Days
          </button>
          <button className="px-6 py-2 text-stone-400 text-[10px] font-black uppercase tracking-widest hover:text-primary transition-colors">
            30 Days
          </button>
          <button className="px-6 py-2 text-stone-400 text-[10px] font-black uppercase tracking-widest hover:text-primary transition-colors">
            90 Days
          </button>
        </div>
      </div>

      {/* SVG Line Chart Visualization */}
      <div className="w-full h-80 relative group">
        <svg
          className="w-full h-full overflow-visible"
          preserveAspectRatio="none"
          viewBox="0 0 1200 150"
        >
          {/* Grid Lines */}
          {[0, 25, 50, 75, 100].map((pos) => (
            <line
              key={pos}
              className="stroke-stone-100 dark:stroke-stone-800"
              strokeWidth="1"
              x1="0"
              x2="1200"
              y1={`${pos}%`}
              y2={`${pos}%`}
            ></line>
          ))}

          {/* Reports Line (Dashed / Demand) */}
          <path
            className="opacity-20 group-hover:opacity-40 transition-opacity duration-500"
            d="M0 100 Q 200 40, 400 110 T 800 60 T 1200 90"
            fill="none"
            stroke="#ba1a1a"
            strokeDasharray="12 6"
            strokeWidth="3"
            strokeLinecap="round"
          ></path>

          {/* Allocation Line (Solid / Capacity) */}
          <path
            className="transition-all duration-700"
            d="M0 110 Q 150 130, 300 60 T 600 80 T 900 40 T 1200 70"
            fill="none"
            stroke="#1e6d1e"
            strokeWidth="5"
            strokeLinecap="round"
          ></path>

          {/* Data Points */}
          <circle
            cx="300"
            cy="60"
            fill="#1e6d1e"
            r="8"
            className="animate-pulse shadow-lg"
          ></circle>
          <circle
            cx="900"
            cy="40"
            fill="#1e6d1e"
            r="8"
            className="animate-pulse shadow-lg"
          ></circle>
        </svg>

        {/* Legend */}
        <div className="absolute top-0 right-0 flex gap-6 px-4 py-2 bg-stone-50/50 dark:bg-stone-800/50 rounded-xl backdrop-blur-lg">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-primary rounded-full"></span>
            <span className="text-[9px] font-black uppercase tracking-widest text-stone-500">
              Active Crew
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-1 bg-error/40 border-b border-dashed border-error rounded-full"></span>
            <span className="text-[9px] font-black uppercase tracking-widest text-stone-500">
              Report Demand
            </span>
          </div>
        </div>

        {/* Tooltip Callout */}
        <div className="absolute top-4 left-[75%] bg-stone-900 text-white p-5 rounded-2xl shadow-2xl -translate-x-1/2 border border-white/10 group-hover:scale-110 transition-transform duration-300">
          <p className="text-[8px] uppercase tracking-[0.2em] text-primary font-black mb-1">
            Peak Performance
          </p>
          <p className="text-lg font-black font-headline tracking-tighter">
            128 Crews Active
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="material-symbols-outlined text-xs text-primary-container">trending_up</span>
            <span className="text-[10px] font-black text-primary-container">+12% vs Demand</span>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-10 px-4 text-[9px] font-black uppercase tracking-[0.2em] text-stone-400 font-label">
        <span>Mon, May 1</span>
        <span>Wed, May 3</span>
        <span>Fri, May 5</span>
        <span>Sun, May 7</span>
        <span>Tue, May 9</span>
        <span>Thu, May 11</span>
      </div>
    </div>
  );
};

export default ResourceAllocationChart;
