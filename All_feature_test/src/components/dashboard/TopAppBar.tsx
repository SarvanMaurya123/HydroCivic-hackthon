import React from "react";
import Link from "next/link";

const TopAppBar = () => {
  return (
    <header className="fixed top-0 right-0 left-64 h-16 bg-white/90 dark:bg-[#1b1c1c]/90 backdrop-blur-md flex justify-between items-center px-8 w-auto z-40 shadow-[0_24px_40px_0_rgba(27,28,28,0.06)] border-b border-stone-200/50">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold font-headline text-[#1e6d1e] tracking-tight">
          Citizen Dashboard
        </h2>
        <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 uppercase tracking-wider">
          <span
            className="material-symbols-outlined text-xs"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            stars
          </span>
          Top Contributor
        </span>
      </div>
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-4 bg-stone-100 dark:bg-stone-800 px-4 py-1.5 rounded-full w-64 border border-stone-200/50">
          <span className="material-symbols-outlined text-stone-400 text-sm">
            search
          </span>
          <input
            className="bg-transparent border-none text-xs focus:ring-0 w-full placeholder:text-stone-400 font-medium"
            placeholder="Search reports..."
            type="text"
          />
        </div>
        <div className="flex items-center gap-4 border-l border-stone-200 dark:border-stone-700 pl-6">
          <div className="relative cursor-pointer hover:bg-stone-100 dark:hover:bg-stone-800 p-2 rounded-full transition-colors">
            <span className="material-symbols-outlined text-stone-500">
              notifications
            </span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold leading-none text-on-surface">
                Alex Rivera
              </p>
              <p className="text-[10px] text-stone-500 uppercase tracking-widest font-bold mt-1">
                Lvl 24 Steward
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-primary-container shadow-sm">
              <img
                alt="Alex Rivera"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJ_EMr5bMidcmr7koI2HNx5TYUoDlm9riVrKeRzCumI2XlpvP1trIfmCGNZgzqH-aB3PfJdUEyXDAe4R9GzBzqMgP4AdAGP70DL3pbP_k_YnlgIzWGuzq92ipc5pvExWWBwp-O24fTsteSTCTjCON5h9waBdmjZzE8kDGn96sjE41FyKJ3Le43svOiIW2vNCKJSR9rHANA9GXF0nVug01bvyJx8FETCijZUS6VG4hwkZDBf2p6ZgYMfMmL6EbgtPM1vY-UFs3-VRY"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopAppBar;
