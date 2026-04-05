import React from "react";

const BadgeMilestone = () => {
  return (
    <div className="bg-white dark:bg-stone-900 rounded-2xl p-8 flex flex-col items-center justify-center text-center border border-stone-100 dark:border-stone-800 shadow-sm">
      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 animate-pulse shadow-inner">
        <span
          className="material-symbols-outlined text-4xl"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          forest
        </span>
      </div>
      <h3 className="text-xl font-bold font-headline mb-2 text-on-surface">
        Water Wise Badge
      </h3>
      <p className="text-sm text-stone-500 mb-6 font-medium leading-tight">
        Awarded for consistent accuracy in leak location reporting across Sector 7.
      </p>
      <button className="px-8 py-2.5 bg-on-surface text-surface rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-stone-800 transition-all active:scale-95">
        Share Milestone
      </button>
    </div>
  );
};

export default BadgeMilestone;
