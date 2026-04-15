"use client";

import React from "react";

export const UserStatsGrid = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
      {/* Contributing Citizens */}
      <div className="bg-white dark:bg-stone-900 p-8 rounded-[40px] shadow-[0_24px_48px_rgba(27,28,28,0.04)] border border-stone-100 dark:border-stone-800 relative overflow-hidden group">
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
              <span className="material-symbols-outlined text-2xl">groups</span>
            </div>
            <span className="px-3 py-1 bg-primary text-white rounded-lg text-[10px] font-black tracking-widest uppercase">
              Active Growth
            </span>
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-2">Social Infrastructure</p>
          <div className="text-5xl font-black font-headline tracking-tighter text-on-surface mb-4">1,240</div>
          <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest">
            <span className="material-symbols-outlined text-sm">trending_up</span>
            12% increase this month
          </div>
        </div>
      </div>

      {/* Community Accuracy */}
      <div className="bg-white dark:bg-stone-900 p-8 rounded-[40px] shadow-[0_24px_48px_rgba(27,28,28,0.04)] border border-stone-100 dark:border-stone-800 relative overflow-hidden group">
        <div className="relative z-10">
           <div className="flex items-center justify-between mb-8">
            <div className="w-12 h-12 rounded-2xl bg-secondary-container/20 flex items-center justify-center text-on-secondary-container group-hover:bg-primary group-hover:text-white transition-all">
              <span className="material-symbols-outlined text-2xl">verified</span>
            </div>
            <span className="px-3 py-1 bg-stone-100 text-stone-500 rounded-lg text-[10px] font-black tracking-widest uppercase">
              Data Integrity
            </span>
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-2">Community Accuracy</p>
          <div className="text-5xl font-black font-headline tracking-tighter text-on-surface mb-4">94.2%</div>
          <div className="flex items-center gap-2 text-stone-500 font-black text-[10px] uppercase tracking-widest">
            <span className="material-symbols-outlined text-sm">check_circle</span>
            Standardizing data intake
          </div>
        </div>
      </div>

      {/* Pending Rewards */}
      <div className="bg-white dark:bg-stone-900 p-8 rounded-[40px] shadow-[0_24px_48px_rgba(27,28,28,0.04)] border border-stone-100 dark:border-stone-800 relative overflow-hidden group border-l-4 border-l-error">
        <div className="relative z-10">
           <div className="flex items-center justify-between mb-8">
            <div className="w-12 h-12 rounded-2xl bg-error/5 flex items-center justify-center text-error group-hover:bg-error group-hover:text-white transition-all">
              <span className="material-symbols-outlined text-2xl">redeem</span>
            </div>
            <span className="px-3 py-1 bg-error-container text-on-error-container rounded-lg text-[10px] font-black tracking-widest uppercase">
              Action Required
            </span>
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-2">Rewards to Approve</p>
          <div className="text-5xl font-black font-headline tracking-tighter text-on-surface mb-4">42</div>
          <div className="flex items-center gap-2 text-error font-black text-[10px] uppercase tracking-widest">
            <span className="material-symbols-outlined text-sm">priority_high</span>
            Requires immediate review
          </div>
        </div>
      </div>
    </section>
  );
};
