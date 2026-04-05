import React from "react";

interface DashboardTopBarProps {
  persona?: "elena" | "default";
}

const DashboardTopBar = ({ persona = "default" }: DashboardTopBarProps) => {
  const isElena = persona === "elena";

  return (
    <header className="flex items-center justify-between w-full px-8 py-4 bg-white/80 dark:bg-stone-950/80 backdrop-blur-md sticky top-0 z-40 border-b border-stone-200 dark:border-stone-800 lg:pl-8">
      <div className="flex items-center bg-stone-50 dark:bg-stone-900 rounded-xl px-4 py-2 w-72 md:w-96 group border border-stone-100 dark:border-stone-800">
        <span className="material-symbols-outlined text-outline mr-2 text-lg group-focus-within:text-primary transition-colors">
          search
        </span>
        <input
          className="bg-transparent border-none focus:ring-0 text-sm w-full font-body placeholder:text-outline/50"
          placeholder="Search infrastructure, reports, or data..."
          type="text"
        />
      </div>
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2 bg-primary/5 px-4 py-2 rounded-full border border-primary/10">
          <span
            className="material-symbols-outlined text-primary text-lg"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            database
          </span>
          <span className="text-[11px] font-black uppercase tracking-widest text-on-surface font-headline">
            {isElena ? "2,850 pts" : "12,450 pts"}
          </span>
        </div>
        <div className="hidden sm:flex items-center space-x-4">
          <div className="relative cursor-pointer group">
            <button className="material-symbols-outlined text-stone-500 group-hover:text-primary transition-colors">
              notifications
            </button>
            <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full ring-2 ring-white"></span>
          </div>
          <div className="w-px h-6 bg-outline-variant/30"></div>
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="text-right hidden xl:block">
              <p className="text-sm font-black text-on-surface font-headline uppercase leading-none">
                {isElena ? "Elena Rodriguez" : "Alex Rivera"}
              </p>
              <p className="text-[9px] uppercase tracking-widest text-outline font-black font-headline mt-1">
                {isElena ? "Civic Hero • Level 4" : "Lvl 24 Steward"}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl overflow-hidden ring-2 ring-primary/20 shadow-lg group-hover:scale-105 transition-transform duration-300">
              <img
                alt="Profile"
                className="w-full h-full object-cover"
                src={
                  isElena
                    ? "https://lh3.googleusercontent.com/aida-public/AB6AXuCptlNcxSsLwuU0MOGBKZ8d2rlGEytea1r4UEFAyXD5NARxoJQaUMt1lSVrIcbfxmoIEMXTa0di3xdFXJAG0e-EAa_RMus923J73_2a9CqDpmz2mOw7yOXtMEr-pZafYs4felloEcHXYknxi1dKJqjPhOjX_QVG5XPVKY3UPPNfrLZnyWa1YQvwHCi5Xx1bSdj35SGosZSrueARSot8LUBHPCfLuXKJJFgpusJMcEWbMMu73P-lauH4cYrUAmKrzUYm9VWd_GFX-pA"
                    : "https://lh3.googleusercontent.com/aida-public/AB6AXuCJ_EMr5bMidcmr7koI2HNx5TYUoDlm9riVrKeRzCumI2XlpvP1trIfmCGNZgzqH-aB3PfJdUEyXDAe4R9GzBzqMgP4AdAGP70DL3pbP_k_YnlgIzWGuzq92ipc5pvExWWBwp-O24fTsteSTCTjCON5h9waBdmjZzE8kDGn96sjE41FyKJ3Le43svOiIW2vNCKJSR9rHANA9GXF0nVug01bvyJx8FETCijZUS6VG4hwkZDBf2p6ZgYMfMmL6EbgtPM1vY-UFs3-VRY"
                }
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardTopBar;
