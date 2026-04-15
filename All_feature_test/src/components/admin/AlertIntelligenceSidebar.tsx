import React from "react";

export const AlertIntelligenceSidebar = () => {
  return (
    <div className="space-y-8">
      {/* Network Health Bento */}
      <div className="bg-primary p-10 rounded-[40px] text-white shadow-[0_32px_64px_rgba(30,109,30,0.2)] relative overflow-hidden group">
        <div className="relative z-10">
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-white/60">Infrastructure Health</h4>
          <div className="text-6xl font-black font-headline tracking-tighter mb-2 group-hover:scale-110 transition-transform origin-left">
            94.2<span className="text-3xl font-bold opacity-60">%</span>
          </div>
          <p className="text-sm font-medium opacity-80 mb-8 leading-relaxed max-w-[200px]">
            Network stability is within optimal parameters. 2 critical nodes require attention.
          </p>
          <div className="flex gap-2">
            <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden shadow-inner">
              <div className="h-full bg-white w-[94.2%] shadow-[0_0_12px_rgba(255,255,255,0.5)]"></div>
            </div>
          </div>
        </div>
        <div className="absolute -bottom-8 -right-8 opacity-10 group-hover:opacity-20 transition-opacity duration-700">
          <span className="material-symbols-outlined text-[10rem] font-black">monitoring</span>
        </div>
      </div>

      {/* Active Incident Zone Map Context */}
      <div className="bg-white dark:bg-stone-900 rounded-[40px] p-10 border border-stone-100 dark:border-stone-800 shadow-[0_24px_48px_rgba(27,28,28,0.04)] overflow-hidden group">
        <div className="flex items-center justify-between mb-8">
          <h4 className="text-sm font-black font-headline uppercase tracking-tighter text-on-surface group-hover:text-primary transition-colors">Active Incident Zone</h4>
          <span className="material-symbols-outlined text-primary font-black animate-bounce">near_me</span>
        </div>
        <div className="w-full h-56 bg-stone-100 dark:bg-stone-800 rounded-[32px] mb-6 flex items-center justify-center relative overflow-hidden shadow-inner cursor-crosshair">
          <img
            alt="Aerial view of urban water management zone"
            className="w-full h-full object-cover rounded-[32px] opacity-80 grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiKvqKejsvzn-_rL6Dm9XniueiHSA8hFoKMm2m4IJVRHr2TeJcDBFf2mBN4OUmwY1ZYVQ3lYOgpAy8IItGNSGhNOhgTdbSATZptWfrri2UjPrpmkR-ucAETQVy0YkAV3BKx86THP_cWzBGfYP7fuqu46q9iQJpku4zz23dJL8uQjU7oVf2dI6WTHC68sK7TAkiZFPJAChz_LPxPwTmZBUfXH4vAxQzeWU1VNg4Y9JCZHyhkl-49NNol7w4VkJDoUWw7HG_SxV9evQ"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 bg-error rounded-full animate-ping opacity-50 shadow-[0_0_20px_rgba(186,26,26,0.5)]"></div>
            <div className="absolute w-6 h-6 bg-error rounded-full shadow-2xl border-[3px] border-white group-hover:scale-150 transition-transform"></div>
          </div>
          {/* Scanline Effect Overlay */}
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_4px,3px_100%]"></div>
        </div>
        <p className="text-[10px] font-black uppercase tracking-widest text-stone-400 mb-2 italic">Map focus: Sector 4G, Waterfront</p>
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-error animate-pulse shadow-[0_0_8px_rgba(186,26,26,0.8)]"></span>
          <span className="text-[10px] font-black text-on-surface uppercase tracking-widest leading-none">Live Telemetry Active</span>
        </div>
      </div>

      {/* Dispatch History Activity List */}
      <div className="bg-stone-50 dark:bg-stone-800/30 rounded-[40px] p-10 border border-stone-100 dark:border-stone-800/50 shadow-sm">
        <h4 className="text-sm font-black font-headline uppercase tracking-tighter text-on-surface mb-10">Dispatch History</h4>
        <ul className="space-y-10 relative">
          {/* Vertical Stepper Line */}
          <div className="absolute left-[3px] top-2 bottom-2 w-0.5 bg-stone-200 dark:bg-stone-700"></div>

          {[
            { title: "Crew Delta Dispatched", info: "Node SV-402 • 10:42 AM", color: "bg-primary shadow-primary/20", active: true },
            { title: "Ticket #2201 Resolved", info: "Hillside Reservoir • 09:15 AM", color: "bg-stone-300 dark:bg-stone-600", active: false },
            { title: "System Diagnostic Complete", info: "Main Gateway • 08:30 AM", color: "bg-primary shadow-primary/20", active: false },
          ].map((item, i) => (
            <li key={i} className="flex gap-6 items-start group">
              <div className={`w-2 h-2 rounded-full z-10 translate-y-1.5 ring-4 ring-white dark:ring-stone-900 group-hover:scale-150 transition-transform ${item.color} ${item.active ? 'animate-pulse' : ''}`}></div>
              <div className="group-hover:translate-x-2 transition-transform">
                <p className={`text-sm font-black font-headline ${item.active ? 'text-primary' : 'text-on-surface'}`}>{item.title}</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-stone-400 mt-1">{item.info}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export const AlertFAB = () => {
  return (
    <button className="fixed bottom-12 right-12 w-20 h-20 bg-primary text-white rounded-[32px] shadow-[0_32px_64px_rgba(30,109,30,0.4)] flex items-center justify-center hover:scale-110 active:scale-90 transition-all z-50 group hover:bg-stone-900">
      <span
        className="material-symbols-outlined text-4xl group-hover:rotate-180 transition-transform duration-500"
        style={{ fontVariationSettings: "'FILL' 1" }}
      >
        add_alert
      </span>
      <div className="absolute -top-2 -right-2 bg-error text-white text-[10px] font-black w-8 h-8 rounded-full flex items-center justify-center border-4 border-white dark:border-stone-950 shadow-lg pulse">
        2
      </div>
    </button>
  );
};
