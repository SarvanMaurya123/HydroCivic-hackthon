import React from "react";

const IncidentDetailsSidebar = () => {
  return (
    <aside className="absolute top-16 right-0 w-[400px] h-[calc(100%-4rem)] bg-white dark:bg-stone-900 shadow-[-16px_0_48px_rgba(0,0,0,0.1)] z-40 overflow-y-auto border-l border-stone-100 dark:border-stone-800 transition-all duration-500 ease-in-out">
      <div className="p-8">
        {/* Header & Priority */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <span className="bg-error-container text-on-error-container text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
              High Priority
            </span>
            <h2 className="text-3xl font-black font-headline text-on-surface mt-4 tracking-tighter">
              Report Details
            </h2>
            <p className="text-stone-400 text-xs font-black uppercase tracking-widest mt-1">
              Ticket #LW-2094-X
            </p>
          </div>
          <button className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors group">
            <span className="material-symbols-outlined text-stone-400 group-hover:rotate-90 transition-transform">close</span>
          </button>
        </div>

        {/* Incident Preview Image */}
        <div className="mb-8 rounded-3xl overflow-hidden aspect-video relative group border border-stone-100 dark:border-stone-800 shadow-xl">
          <img
            alt="Leak incident"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjtMQwUjHA8NeF3TukgdG_EVOOEzQ-6EPVKY-EvhuzixWb7j39QnrMvrKiB4SWsbDlAAe2SD12HUxwLilLkPwmU-iJ6BzUC9q6A6OSYf8r6dPO5WSstUZtpEEERgmJPOnu6wY2zZ3Y-bIes0xpt8eoNCN0qeGHhXNr5EjjribWgaCkPKHub8e1f3TU_3NJndX5alnjep8H8ifr-Nh3z8bEuqG44O1NJFqXNe0J38FoVrWzxA2O2lHU5ZCdic80_Stnziyh_wKwRSg"
          />
          <div className="absolute bottom-4 right-4 bg-stone-900/80 backdrop-blur-md px-4 py-1 rounded-full text-[10px] text-white font-black tracking-widest border border-white/10 uppercase">
            Jan 24, 2024 • 09:15 AM
          </div>
        </div>

        {/* Core Attributes */}
        <div className="space-y-8 mb-10">
          <div className="group cursor-pointer">
            <label className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em] block mb-2 font-label">
              Status
            </label>
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-primary-container animate-pulse shadow-[0_0_8px_rgba(95,173,86,0.5)]"></span>
              <span className="text-sm font-black text-on-surface uppercase tracking-widest font-headline">
                Investigation In Progress
              </span>
            </div>
          </div>

          <div className="group cursor-pointer">
            <label className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em] block mb-2 font-label">
              Location
            </label>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
              <p className="text-sm font-black text-on-surface font-headline leading-tight">
                422 Oakwood Dr, Northwest District <br />
                <span className="text-[10px] text-stone-500 font-medium">Zone 4 Coverage</span>
              </p>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em] block mb-2 font-label">
              Description
            </label>
            <p className="text-sm leading-relaxed text-stone-500 font-medium bg-stone-50/50 dark:bg-stone-800/30 p-4 rounded-2xl border border-stone-100 dark:border-stone-800">
              Citizen reported significant water pressure drop and visible pooling near the main junction valve. Thermal imaging suggests a fracture in the secondary coupling unit.
            </p>
          </div>

          <div className="bg-primary/5 dark:bg-primary/10 p-6 rounded-3xl border border-primary/10 shadow-inner">
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>sensors</span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Live Sensor Telemetry</span>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">Flow Rate</p>
                <p className="text-xl font-black font-headline text-on-surface tracking-tighter">-12.4 <span className="text-xs font-medium text-stone-400">gal/min</span></p>
              </div>
              <div>
                <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">Pressure</p>
                <p className="text-xl font-black font-headline text-on-surface tracking-tighter">14 <span className="text-xs font-medium text-stone-400">PSI</span></p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Command Center */}
        <div className="space-y-4 mb-10">
          <button className="w-full h-16 bg-primary text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl flex items-center justify-center gap-3 hover:bg-stone-900 active:scale-95 transition-all shadow-2xl shadow-primary/20 group">
            <span className="material-symbols-outlined text-xl group-hover:rotate-12 transition-transform">person_add</span>
            Assign Workforce Team
          </button>
          <button className="w-full h-14 bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 font-black text-[10px] uppercase tracking-widest rounded-2xl flex items-center justify-center gap-3 hover:bg-stone-50 dark:hover:bg-stone-800 transition-all active:scale-95 shadow-sm group">
            <span className="material-symbols-outlined text-lg group-hover:scale-125 transition-transform">share</span>
            Share Intelligence Report
          </button>
        </div>

        {/* Audit Activity Log */}
        <div className="pt-8 border-t border-stone-100 dark:border-stone-800">
          <label className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em] block mb-6 font-label">
            Audit Activity Log
          </label>
          <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-stone-100 dark:before:bg-stone-800 before:pointer-events-none">
            <div className="flex gap-6 relative group">
              <div className="w-6 h-6 rounded-full bg-primary/20 border-4 border-white dark:border-stone-950 z-10 flex items-center justify-center group-hover:scale-125 transition-transform shadow-md">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
              </div>
              <div className="flex-1">
                <p className="text-[11px] font-black text-on-surface uppercase tracking-wider group-hover:text-primary transition-colors">Reported by Citizen</p>
                <p className="text-[10px] text-stone-400 font-bold mt-1">08:42 AM via Mobile • Auth ID: 9912</p>
              </div>
            </div>
            <div className="flex gap-6 relative group">
              <div className="w-6 h-6 rounded-full bg-stone-100 dark:bg-stone-800 border-4 border-white dark:border-stone-950 z-10 flex items-center justify-center group-hover:scale-125 transition-transform shadow-md">
                <div className="w-2 h-2 rounded-full bg-stone-400"></div>
              </div>
              <div className="flex-1">
                <p className="text-[11px] font-black text-stone-500 uppercase tracking-wider group-hover:text-on-surface transition-colors">AI Triage Validation</p>
                <p className="text-[10px] text-stone-400 font-bold mt-1">08:45 AM • Computer Vision Confirmed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default IncidentDetailsSidebar;
