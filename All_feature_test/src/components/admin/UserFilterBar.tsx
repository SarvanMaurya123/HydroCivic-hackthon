"use client";

import React from "react";

export const UserFilterBar = () => {
  return (
    <section className="flex flex-wrap items-center justify-between gap-6 mb-10">
      {/* Search & Global Selection Tools */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative group">
          <select className="appearance-none bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 rounded-2xl px-6 py-4 pr-12 text-xs font-black uppercase tracking-widest text-on-surface focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all cursor-pointer shadow-sm">
            <option>All Districts</option>
            <option>North Industrial</option>
            <option>Central Residential</option>
            <option>South Coastal</option>
            <option>West Highlands</option>
          </select>
          <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none group-hover:text-primary transition-colors">
            expand_more
          </span>
        </div>

        <div className="relative group">
          <select className="appearance-none bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 rounded-2xl px-6 py-4 pr-12 text-xs font-black uppercase tracking-widest text-on-surface focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all cursor-pointer shadow-sm">
            <option>Contributor level: All</option>
            <option>Elite Contributors</option>
            <option>Gold Contributors</option>
            <option>Silver Contributors</option>
            <option>Apprentice</option>
          </select>
          <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none group-hover:text-primary transition-colors">
            filter_list
          </span>
        </div>
      </div>

      {/* Global Actions */}
      <div className="flex items-center gap-4">
        <button className="flex items-center gap-3 px-6 py-4 bg-stone-100 dark:bg-stone-800 text-on-surface-variant hover:bg-stone-200 dark:hover:bg-stone-700 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95">
          <span className="material-symbols-outlined text-lg">download</span>
          Export Full Dataset
        </button>
        <button className="flex items-center gap-3 px-8 py-4 bg-primary text-white hover:bg-stone-900 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all active:scale-95 group">
          <span className="material-symbols-outlined text-lg group-hover:rotate-12 transition-transform">person_add</span>
          Invite New Member
        </button>
      </div>
    </section>
  );
};
