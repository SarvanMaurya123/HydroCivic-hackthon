import React from "react";

const ImpactOverview = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Contributions */}
        <div className="bg-surface-container-lowest p-8 rounded-3xl group transition-all hover:bg-surface-container-low border border-outline-variant/10 shadow-xl shadow-surface-dim/5">
          <p className="text-[10px] uppercase tracking-[0.3em] font-black text-on-surface-variant mb-6 font-headline">
            Total Contributions
          </p>
          <div className="flex items-end gap-3">
            <h3 className="text-5xl font-black text-primary font-headline tracking-tighter leading-none">
              142
            </h3>
            <span
              className="material-symbols-outlined text-primary mb-1 text-4xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              analytics
            </span>
          </div>
          <p className="text-[10px] text-primary font-black uppercase tracking-widest mt-4 font-headline">
            +12 this month
          </p>
        </div>
        {/* Water Saved */}
        <div className="bg-surface-container-lowest p-8 rounded-3xl group transition-all hover:bg-surface-container-low border border-outline-variant/10 shadow-xl shadow-surface-dim/5">
          <p className="text-[10px] uppercase tracking-[0.3em] font-black text-on-surface-variant mb-6 font-headline">
            Water Saved (Est.)
          </p>
          <div className="flex items-end gap-3">
            <h3 className="text-5xl font-black text-primary font-headline tracking-tighter leading-none">
              18.4k
            </h3>
            <span className="text-xs font-black text-primary mb-1 uppercase tracking-widest font-headline">
              GAL
            </span>
          </div>
          <p className="text-[10px] text-outline font-black uppercase tracking-widest mt-4 font-headline">
            Ranked #14 in District
          </p>
        </div>
        {/* Tokens */}
        <div className="bg-surface-container-lowest p-8 rounded-3xl group transition-all hover:bg-surface-container-low border border-outline-variant/10 shadow-xl shadow-surface-dim/5">
          <p className="text-[10px] uppercase tracking-[0.3em] font-black text-on-surface-variant mb-6 font-headline">
            Rewards Earned
          </p>
          <div className="flex items-end gap-3">
            <h3 className="text-5xl font-black text-primary font-headline tracking-tighter leading-none">
              2,850
            </h3>
            <span
              className="material-symbols-outlined text-primary mb-1 text-4xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              token
            </span>
          </div>
          <p className="text-[10px] text-outline font-black uppercase tracking-widest mt-4 font-headline">
            500 until Platinum
          </p>
        </div>
      </div>

      {/* Global Highlights CTA */}
      <div className="bg-primary text-white p-10 rounded-3xl flex items-center justify-between relative overflow-hidden group shadow-2xl shadow-primary/20">
        <div className="relative z-10 flex border-none items-center gap-8">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md shadow-inner group-hover:scale-110 transition-transform duration-500">
            <span
              className="material-symbols-outlined text-white text-3xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
          </div>
          <div className="space-y-1">
            <h4 className="text-2xl font-black font-headline tracking-tighter uppercase leading-none">
              You are among top contributors!
            </h4>
            <p className="text-white/80 text-sm font-medium max-w-sm leading-relaxed">
              Your reports helped save 15% more water this quarter than the city
              average. Keep up the vital work.
            </p>
          </div>
        </div>
        <button className="relative z-10 bg-white text-primary px-8 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-surface-bright transition-all active:scale-95 font-headline shadow-2xl shadow-black/10">
          View Rankings
        </button>
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 w-64 h-full bg-white/5 skew-x-[-20deg] translate-x-20"></div>
        <div className="absolute top-0 right-12 w-32 h-full bg-white/10 skew-x-[-20deg] translate-x-20 transition-transform group-hover:translate-x-16 duration-700"></div>
      </div>
    </div>
  );
};

export default ImpactOverview;
