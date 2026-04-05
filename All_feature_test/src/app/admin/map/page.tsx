import React from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import AdminMapCanvas from "@/components/admin/AdminMapCanvas";
import { MapLegend, MapControls } from "@/components/admin/MapOverlays";
import IncidentDetailsSidebar from "@/components/admin/IncidentDetailsSidebar";

const AdminMapViewPage = () => {
  return (
    <AdminLayout>
      <div className="relative h-screen bg-stone-100 overflow-hidden">
        {/* Top Overlay Header */}
        <header className="absolute top-0 left-0 right-0 h-20 bg-white/80 dark:bg-stone-900/80 backdrop-blur-xl z-50 flex justify-between items-center px-10 border-b border-stone-100 dark:border-stone-800 pointer-events-none">
          <div className="flex items-center gap-6 pointer-events-auto">
            <span className="text-2xl font-black tracking-tighter text-on-surface uppercase font-headline">
              HydroCivic <span className="text-primary tracking-widest font-black text-sm ml-2">MAP_VIEW</span>
            </span>
            <div className="h-6 w-px bg-stone-200 dark:bg-stone-700"></div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>location_searching</span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-500">
                Zone 4: Northwest Reservoir
              </span>
            </div>
          </div>

          <div className="flex items-center gap-8 pointer-events-auto">
            <div className="relative">
              <input
                className="bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-700 rounded-2xl px-12 py-3 text-xs w-72 focus:ring-4 focus:ring-primary/10 transition-all font-medium shadow-inner"
                placeholder="Search infrastructure assets..."
                type="text"
              />
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">search</span>
            </div>
            <div className="flex items-center gap-4">
               <button className="p-3 rounded-2xl bg-white dark:bg-stone-800 border border-stone-100 dark:border-stone-700 hover:bg-primary hover:text-white transition-all shadow-sm active:scale-90">
                <span className="material-symbols-outlined text-xl">notifications</span>
              </button>
              <button className="p-3 rounded-2xl bg-white dark:bg-stone-800 border border-stone-100 dark:border-stone-700 hover:bg-primary hover:text-white transition-all shadow-sm active:scale-90">
                <span className="material-symbols-outlined text-xl">account_circle</span>
              </button>
            </div>
          </div>
        </header>

        {/* Global Map Canvas */}
        <AdminMapCanvas />

        {/* Overlays */}
        <MapLegend />
        <MapControls />

        {/* Incident Command Center Sidebar */}
        <IncidentDetailsSidebar />
      </div>
    </AdminLayout>
  );
};

export default AdminMapViewPage;
