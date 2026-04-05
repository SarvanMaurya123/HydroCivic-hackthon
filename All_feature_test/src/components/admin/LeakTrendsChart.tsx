"use client";

import React from "react";

const LeakTrendsChart = () => {
  const bars = [
    { label: "MON", height: "40%", opacity: "opacity-20" },
    { label: "TUE", height: "65%", opacity: "opacity-40" },
    { label: "WED", height: "55%", opacity: "opacity-60" },
    { label: "THU", height: "95%", opacity: "opacity-100" },
    { label: "FRI", height: "75%", opacity: "opacity-80" },
    { label: "SAT", height: "30%", opacity: "opacity-30" },
    { label: "SUN", height: "25%", opacity: "opacity-20" },
  ];

  return (
    <div className="bg-white dark:bg-stone-900 p-8 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h3 className="text-lg font-black font-headline text-on-surface leading-none">
            Leak Trends
          </h3>
          <p className="text-[10px] text-stone-400 font-black uppercase tracking-widest mt-1">
            Weekly occurrence by volume
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded bg-primary"></span>
          <span className="text-[10px] font-black text-stone-500 uppercase tracking-tighter">
            Reported Leaks
          </span>
        </div>
      </div>

      <div className="h-64 flex items-end justify-between gap-4 px-4 relative">
        {/* Grid Lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-50">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="border-b border-stone-100 dark:border-stone-800 w-full"
            ></div>
          ))}
        </div>

        {/* Bars */}
        {bars.map((bar, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
            <div
              className={`w-full bg-primary rounded-t-xl transition-all duration-500 cursor-pointer hover:shadow-lg hover:shadow-primary/20 ${bar.opacity} group-hover:opacity-100`}
              style={{ height: bar.height }}
            ></div>
            <span className="text-[10px] font-black text-stone-400 tracking-widest font-label">
              {bar.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeakTrendsChart;
