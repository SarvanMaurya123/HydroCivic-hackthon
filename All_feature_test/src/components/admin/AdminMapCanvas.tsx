"use client";

import React from "react";

const AdminMapCanvas = () => {
  return (
    <div className="absolute inset-0 z-0 bg-stone-200 overflow-hidden">
      {/* High-Resolution Satellite Map Background */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] hover:scale-110"
        style={{
          backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC_68_gwPcE5rj_F6ApD6kJJWHT7UFvPTUbVnnUHX-rYgNJnkWbRfmuNEQwzqdH2lF3M69qsaqbsU7ZmqIUJuLFg14BtZV3cctYrre1SfBhyclGn7ouSiO1rkVrfdFQ5pJuOGzaFYQtK9RD6N5USJTCerT_ZkYmG6PurXmbKvr1-mEvYNvDLuASSr8pCFjcDqmPMD8-gtNh3sEsDqHXQWQAcoIdih4qHxHmZqsaNJrah8On7V1aIwwtsNLvMuDepSfF4YSzxLjlIUE')",
        }}
      >
        {/* Pipeline Schematics (Simulated Overlays) */}
        <div className="absolute top-[46%] left-[37%] w-[20%] h-[3px] bg-primary-container/40 -rotate-12 blur-[1px]"></div>
        <div className="absolute top-[52%] left-[48%] w-[18%] h-[3px] bg-stone-400/40 rotate-45 blur-[1px]"></div>
        <div className="absolute top-[35%] left-[40%] w-[15%] h-[2px] bg-stone-400/30 rotate-[80deg] border-t border-dashed border-white/20"></div>

        {/* Marker 1: Active Leak (Primary Green with Pulse) */}
        <div className="absolute top-[45%] left-[35%] group cursor-pointer">
          <div className="relative flex items-center justify-center">
            <div className="absolute w-16 h-16 bg-primary-container/30 rounded-full animate-ping"></div>
            <div className="absolute w-10 h-10 bg-primary-container/20 rounded-full animate-pulse"></div>
            <div className="w-8 h-8 bg-primary-container border-2 border-white rounded-full shadow-2xl flex items-center justify-center z-10 hover:scale-125 transition-transform">
              <span
                className="material-symbols-outlined text-white text-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                water_drop
              </span>
            </div>
          </div>
          <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 bg-on-surface text-white px-4 py-2 rounded-xl shadow-2xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 z-50">
            Leak ID: 8842-NW
          </div>
        </div>

        {/* Marker 2: Stable Node (Gray) */}
        <div className="absolute top-[30%] left-[55%] group cursor-pointer">
          <div className="w-5 h-5 bg-stone-500 border-2 border-white rounded-full shadow-xl hover:scale-110 transition-transform"></div>
          <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-white text-on-surface px-3 py-1 rounded-lg shadow-xl text-[10px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none">
            Valve Node AR-2
          </div>
        </div>

        {/* Marker 3: Pipeline Flow (Secondary) */}
        <div className="absolute top-[60%] left-[65%] group cursor-pointer">
          <div className="w-6 h-6 bg-primary border-2 border-white rounded-full shadow-2xl flex items-center justify-center hover:scale-125 transition-transform">
            <span
              className="material-symbols-outlined text-white text-xs"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              settings_input_component
            </span>
          </div>
          <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 bg-white text-on-surface px-3 py-1 rounded-lg shadow-xl text-[10px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none">
            Flow Sensor S-12
          </div>
        </div>

        {/* Marker 4: Pressure Drop (Error Color) */}
        <div className="absolute top-[20%] left-[45%] group cursor-pointer">
          <div className="relative flex items-center justify-center">
             <div className="absolute w-10 h-10 bg-error/20 rounded-full animate-pulse"></div>
             <div className="w-6 h-6 bg-error border-2 border-white rounded-full shadow-2xl flex items-center justify-center z-10 hover:scale-125 transition-transform">
                <span className="material-symbols-outlined text-white text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>
                  warning
                </span>
             </div>
          </div>
          <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 bg-error text-white px-3 py-1 rounded-lg shadow-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all z-50">
            Low Pressure: ZONE 9
          </div>
        </div>
      </div>

      {/* Map Vignette Overlay */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.1)]"></div>
    </div>
  );
};

export default AdminMapCanvas;
