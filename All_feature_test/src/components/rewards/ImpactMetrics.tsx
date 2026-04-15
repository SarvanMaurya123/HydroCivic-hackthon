import React from "react";

const ImpactMetrics = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {/* Points Card */}
      <div className="bg-primary rounded-3xl p-6 flex flex-col justify-between text-white shadow-xl shadow-primary/10 relative overflow-hidden h-48">
        <div className="relative z-10">
          <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">
            Points Balance
          </p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-4xl font-black font-headline tracking-tighter">
              4,850
            </h3>
            <span className="text-xs font-bold opacity-60">PTS</span>
          </div>
        </div>
        <div className="relative z-10 flex gap-2">
          <button className="flex-grow bg-white text-primary text-[10px] font-black uppercase tracking-widest py-3 rounded-xl hover:bg-stone-50 transition-all active:scale-95 shadow-lg">
            Redeem
          </button>
          <button className="bg-white/10 text-white text-[10px] font-black uppercase tracking-widest px-4 py-3 rounded-xl hover:bg-white/20 transition-all active:scale-95">
            History
          </button>
        </div>
        <div className="absolute right-[-10%] bottom-[-10%] w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
      </div>

      {/* Verified Reports */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-3xl border border-stone-100 dark:border-stone-800 shadow-sm flex flex-col justify-between h-48">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            verified
          </span>
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-stone-400 mb-1">
            Verified Status
          </p>
          <h4 className="text-3xl font-black text-on-surface font-headline tracking-tighter">
            98
          </h4>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-primary uppercase tracking-tighter">
          <span className="material-symbols-outlined text-sm">trending_up</span>
          <span>+12% this month</span>
        </div>
      </div>

      {/* Rewards Progress */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-3xl border border-stone-100 dark:border-stone-800 shadow-sm flex flex-col justify-between h-48">
        <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 mb-4">
          <span className="material-symbols-outlined">stars</span>
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-stone-400 mb-1">
            Tier Progress
          </p>
          <h4 className="text-3xl font-black text-on-surface font-headline tracking-tighter">
            Steward
          </h4>
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-[9px] font-bold text-stone-400 uppercase tracking-widest">
            <span>Progress</span>
            <span>80%</span>
          </div>
          <div className="w-full bg-stone-100 dark:bg-stone-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-orange-400 h-full w-[80%] rounded-full shadow-[0_0_8px_rgba(251,146,60,0.4)] transition-all duration-1000"></div>
          </div>
        </div>
      </div>

      {/* Impact Score */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-3xl border border-stone-100 dark:border-stone-800 shadow-sm flex flex-col justify-between h-48">
        <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 mb-4">
          <span className="material-symbols-outlined">insights</span>
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-stone-400 mb-1">
            Impact Rank
          </p>
          <h4 className="text-3xl font-black text-on-surface font-headline tracking-tighter">
            Top 5%
          </h4>
        </div>
        <p className="text-[10px] font-medium text-stone-500 leading-tight">
          You are in the top 5% of reporters in Municipal District 7.
        </p>
      </div>
    </div>
  );
};

export default ImpactMetrics;
