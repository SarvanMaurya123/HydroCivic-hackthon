import React from "react";

export const AlertsHeader = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
      <div>
        <h2 className="text-5xl font-black font-headline tracking-tighter text-on-surface mb-4 uppercase">
          Alerts Feed
        </h2>
        <p className="text-on-surface-variant text-lg max-w-xl font-medium leading-relaxed">
          Real-time monitoring of municipal water infrastructure. Priorities are calculated based on sensor telemetry and citizen reporting.
        </p>
      </div>
      <div className="flex items-center gap-4">
        <button className="px-6 py-4 bg-stone-50 dark:bg-stone-900 text-stone-500 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white dark:hover:bg-stone-800 transition-all flex items-center gap-3 border border-stone-100 dark:border-stone-800 shadow-sm active:scale-95">
          <span className="material-symbols-outlined text-lg">done_all</span>
          Silence All
        </button>
        <button className="px-6 py-4 bg-primary text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-stone-900 transition-all flex items-center gap-3 shadow-lg shadow-primary/20 active:scale-95">
          <span className="material-symbols-outlined text-lg">refresh</span>
          Refresh Data
        </button>
      </div>
    </div>
  );
};

export const AlertFilterSection = () => {
  const filters = [
    { name: "All Alerts", active: true },
    { name: "Critical Leak", active: false },
    { name: "Sensor Offline", active: false },
    { name: "Priority Report", active: false },
    { name: "System Update", active: false },
  ];

  return (
    <section className="mb-10 flex flex-wrap items-center gap-4">
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mr-2">Filter Matrix:</span>
      <div className="flex flex-wrap items-center gap-3">
        {filters.map((f, i) => (
          <button
            key={i}
            className={`px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${
              f.active
                ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                : "bg-white dark:bg-stone-950 text-stone-500 border-stone-200 dark:border-stone-800 hover:bg-stone-50 dark:hover:bg-stone-900"
            }`}
          >
            {f.name}
          </button>
        ))}
      </div>
      <div className="h-6 w-px bg-stone-200 dark:bg-stone-800 mx-2"></div>
      <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary hover:underline transition-all">
        <span className="material-symbols-outlined text-base">filter_list</span>
        Advanced Filters
      </button>
    </section>
  );
};
