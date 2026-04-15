"use client";

import React, { useState } from "react";

const ReportsChart = () => {
  const [period, setPeriod] = useState<"Day" | "Week" | "Month">("Week");

  const bars = [
    { height: "40%", current: false },
    { height: "65%", current: false },
    { height: "50%", current: false },
    { height: "85%", current: false },
    { height: "100%", current: true },
    { height: "60%", current: false },
    { height: "45%", current: false },
    { height: "55%", current: false },
    { height: "75%", current: false },
    { height: "40%", current: false },
  ];

  const labels = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun",
    "Mon",
    "Tue",
    "Wed",
  ];

  return (
    <section className="lg:col-span-8">
      <div className="bg-white dark:bg-stone-900 p-8 rounded-xl shadow-[0_24px_40px_rgba(27,28,28,0.06)] h-full border border-stone-100 dark:border-stone-800">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-xl font-extrabold text-on-surface font-headline leading-tight">
              Reporting Activity
            </h2>
            <p className="text-sm text-stone-400 font-medium">
              Submission frequency over the last 30 days
            </p>
          </div>
          <div className="flex bg-stone-50 dark:bg-stone-800 p-1 rounded-xl gap-1">
            {["Day", "Week", "Month"].map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p as any)}
                className={`text-[10px] font-black px-4 py-1.5 rounded-lg transition-all uppercase tracking-widest ${
                  period === p
                    ? "bg-primary text-white shadow-sm"
                    : "text-stone-400 hover:text-stone-600"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="relative h-64 w-full flex items-end justify-between px-2 gap-3">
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
            <div
              key={i}
              className={`flex-grow rounded-t-xl transition-all duration-500 cursor-pointer ${
                bar.current
                  ? "bg-primary shadow-lg shadow-primary/20 scale-y-105"
                  : "bg-primary/10 hover:bg-primary/25"
              }`}
              style={{ height: bar.height }}
            ></div>
          ))}
        </div>

        <div className="flex justify-between mt-4 px-2 text-[10px] font-black text-stone-400 uppercase tracking-[0.2em] font-headline">
          {labels.map((l, i) => (
            <span key={i}>{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReportsChart;
