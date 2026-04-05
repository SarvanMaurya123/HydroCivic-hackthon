"use client";

import React from "react";

export const UserManagementHeader = () => {
  return (
    <section className="grid grid-cols-12 gap-10 mb-12 items-end">
      {/* Page Context */}
      <div className="col-span-12 lg:col-span-7">
        <h2 className="text-5xl font-black tracking-tighter font-headline text-on-surface leading-none uppercase mb-6">
          User Management
        </h2>
        <p className="text-stone-500 font-medium text-lg max-w-2xl leading-relaxed">
          Oversee the frontline of municipal reporting. Reward high-accuracy citizens 
          and manage contributor levels across all urban districts.
        </p>
      </div>

      {/* Top Performer Bento Card */}
      <div className="col-span-12 lg:col-span-5 bg-primary text-white rounded-[40px] p-10 relative overflow-hidden shadow-[0_32px_64px_rgba(30,109,30,0.2)] group transition-all hover:scale-[1.02] active:scale-95 cursor-pointer">
        <div className="relative z-10 flex flex-col justify-between h-full">
          <div>
            <span className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-md text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-white/10">
              Top Performer
            </span>
            <h3 className="text-3xl font-black font-headline tracking-tighter mb-1">
              Elena Rodriguez
            </h3>
            <p className="text-primary-fixed/80 text-sm font-medium uppercase tracking-widest">
              District 4 · Elite Contributor
            </p>
          </div>

          <div className="mt-10 flex items-center gap-10">
            <div>
              <div className="text-4xl font-black font-headline tracking-tighter">142</div>
              <div className="text-[10px] uppercase font-black tracking-[0.2em] opacity-60">Verified Reports</div>
            </div>
            <div className="h-10 w-px bg-white/20"></div>
            <div>
              <div className="text-4xl font-black font-headline tracking-tighter">98%</div>
              <div className="text-[10px] uppercase font-black tracking-[0.2em] opacity-60">Data Accuracy</div>
            </div>
          </div>
        </div>

        {/* Decorative Graphic Element */}
        <div className="absolute right-[-40px] top-1/2 -translate-y-1/2 opacity-10 pointer-events-none group-hover:rotate-12 group-hover:scale-125 transition-all duration-1000">
           <span className="material-symbols-outlined text-[180px]" style={{ fontVariationSettings: "'FILL' 1" }}>
             workspace_premium
           </span>
        </div>
      </div>
    </section>
  );
};
