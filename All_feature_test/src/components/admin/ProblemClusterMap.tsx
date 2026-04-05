"use client";

import React from "react";

const ProblemClusterMap = () => {
  return (
    <div className="bg-white dark:bg-stone-900 p-8 rounded-3xl shadow-[0_24px_40px_rgba(27,28,28,0.06)] border border-stone-100 dark:border-stone-800">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-black font-headline text-on-surface leading-none tracking-tighter">
            Problem Cluster Map
          </h2>
          <p className="text-[10px] text-stone-400 font-black uppercase tracking-widest mt-2">
            Real-time leak and pressure drop density by district.
          </p>
        </div>
        <div className="flex gap-4">
          <button className="px-4 py-2 text-[10px] font-black uppercase tracking-widest border border-stone-200 dark:border-stone-700 rounded-xl hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors">
            Filters
          </button>
          <button className="px-6 py-2 text-[10px] font-black uppercase tracking-widest bg-primary text-white rounded-xl shadow-lg hover:shadow-primary/20 hover:scale-105 transition-all">
            Export JSON
          </button>
        </div>
      </div>

      <div className="relative w-full h-[500px] bg-stone-100 dark:bg-stone-950 rounded-3xl overflow-hidden group border border-stone-200/50 dark:border-stone-800">
        <img
          className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-[2000ms] ease-out"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKBFtkBCTrX1IVMPaNpdivWRROHveZiEMVyrYsVXL71Pm52GPrydPuD8Fgytuvd6zKEznTRu0LDLwRiWX8bXZmfiYpw3GwNq51L8o90UqJAkoivyXZbmZWDvCwm6Dhf3mkB4Zc60a5C3I_pzIKb1ca36W4lrmG9LCxTNz5F7OL8c3i9lnqwzrBOYzrscfCQ-dUFprejSdIKnYiayBrA3E9KHtG3I-oC1pN8hwqgwAA8Bo-H4FaM4AQLVC--TRSOkjlnpZ93Smg4ho"
          alt="Minimalist heatmap of city water infrastructure pressure points"
        />

        {/* Pulsing Heatmap Overlays */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Optimal Flow Clusters */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-[80px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-primary/10 rounded-full blur-[60px] animate-pulse [animation-delay:1s]"></div>

          {/* High Priority Leak Clusters */}
          <div className="absolute top-1/4 left-1/3 w-32 h-32 bg-error/40 rounded-full blur-[50px] animate-pulse [animation-duration:2s]"></div>
          <div className="absolute top-1/3 right-1/3 w-24 h-24 bg-error/30 rounded-full blur-[40px] animate-pulse [animation-delay:0.5s]"></div>
        </div>

        {/* Map UI Elements */}
        <div className="absolute bottom-6 left-6 bg-white/90 dark:bg-stone-900/90 backdrop-blur-xl p-5 rounded-2xl shadow-2xl border border-white/20 dark:border-white/5 space-y-4">
          <h4 className="text-[10px] font-black uppercase tracking-widest text-stone-500 border-b border-stone-100 dark:border-stone-800 pb-2">
            Legend
          </h4>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 bg-error rounded-full ring-4 ring-error/20"></span>
              <span className="text-[10px] font-black uppercase tracking-widest text-on-surface">
                High Priority Leak
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 bg-primary rounded-full ring-4 ring-primary/20"></span>
              <span className="text-[10px] font-black uppercase tracking-widest text-on-surface">
                Optimal Flow
              </span>
            </div>
          </div>
        </div>

        {/* Floating Metrics Badge */}
        <div className="absolute top-6 right-6 flex items-center gap-2 bg-on-surface text-white px-4 py-2 rounded-full shadow-2xl">
          <span className="w-2 h-2 bg-primary rounded-full animate-ping"></span>
          <span className="text-[10px] font-black uppercase tracking-widest opacity-80">
            Live Stream: ACTIVE
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProblemClusterMap;
