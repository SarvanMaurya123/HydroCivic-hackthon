import React from "react";

export const MapLegend = () => {
  return (
    <div className="absolute bottom-10 left-10 z-30 bg-white/90 dark:bg-stone-900/90 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-stone-100 dark:border-stone-800 max-w-xs transition-all hover:scale-105 active:scale-95 group">
      <h4 className="font-headline font-black text-xs uppercase tracking-[0.2em] mb-4 text-stone-400 group-hover:text-primary transition-colors">
        Infrastructure Legend
      </h4>
      <div className="space-y-4">
        <div className="flex items-center gap-4 group/item cursor-help">
          <span className="w-3 h-3 rounded-full bg-primary-container ring-4 ring-primary-container/20 group-hover/item:animate-ping transition-all"></span>
          <span className="text-[10px] font-black uppercase tracking-widest text-stone-600 dark:text-stone-300">
            Active Leak / Repair Req.
          </span>
        </div>
        <div className="flex items-center gap-4 group/item cursor-help">
          <span className="w-3 h-3 rounded-full bg-stone-400 dark:bg-stone-600 ring-4 ring-stone-200 dark:ring-stone-800"></span>
          <span className="text-[10px] font-black uppercase tracking-widest text-stone-600 dark:text-stone-300">
            Stable Pipeline Node
          </span>
        </div>
        <div className="flex items-center gap-4 group/item cursor-help">
          <div className="w-3 h-0.5 bg-primary/40 rounded-full border-t border-dashed border-primary"></div>
          <span className="text-[10px] font-black uppercase tracking-widest text-stone-600 dark:text-stone-300">
            Main Supply Corridor
          </span>
        </div>
        <div className="flex items-center gap-4 group/item cursor-help">
           <span className="w-3 h-3 rounded-full bg-error ring-4 ring-error/20"></span>
           <span className="text-[10px] font-black uppercase tracking-widest text-stone-600 dark:text-stone-300">
             Pressure Alert Zone
           </span>
        </div>
      </div>
    </div>
  );
};

export const MapControls = () => {
  return (
    <div className="absolute bottom-10 right-[380px] flex flex-col gap-3 z-30 group">
      <div className="flex flex-col bg-white/90 dark:bg-stone-900/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-stone-100 dark:border-stone-800 overflow-hidden divide-y divide-stone-100 dark:divide-stone-800">
        <button className="w-12 h-12 flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-primary hover:text-white transition-all active:scale-90 group/btn">
          <span className="material-symbols-outlined text-lg group-hover/btn:scale-125 transition-transform">add</span>
        </button>
        <button className="w-12 h-12 flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-primary hover:text-white transition-all active:scale-90 group/btn">
          <span className="material-symbols-outlined text-lg group-hover/btn:scale-125 transition-transform">remove</span>
        </button>
      </div>
      <button className="w-12 h-12 bg-white/90 dark:bg-stone-900/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-stone-100 dark:border-stone-800 flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-primary hover:text-white transition-all active:rotate-45 active:scale-90 group/btn">
        <span className="material-symbols-outlined text-lg group-hover/btn:animate-pulse transition-transform">my_location</span>
      </button>
      <button className="w-12 h-12 bg-stone-900 dark:bg-primary text-white rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group/btn">
        <span className="material-symbols-outlined text-lg group-hover/btn:rotate-12 transition-transform">layers</span>
      </button>
    </div>
  );
};
