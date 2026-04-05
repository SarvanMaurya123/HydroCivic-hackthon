import React from "react";

const MapPreview = () => {
  return (
    <section className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/10">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-outline font-headline">
          Incident Location
        </h3>
        <button className="text-primary text-[10px] font-black flex items-center gap-2 hover:bg-primary/5 px-3 py-1.5 rounded-lg transition-colors font-headline uppercase tracking-widest">
          <span
            className="material-symbols-outlined text-sm"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            my_location
          </span>
          Use Current
        </button>
      </div>
      <div className="relative h-64 rounded-xl overflow-hidden bg-stone-200 border border-outline-variant/10 shadow-inner group">
        <img
          className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 transition-all duration-1000"
          alt="Satellite view of urban grid"
          src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1000&auto=format&fit=crop"
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span
            className="material-symbols-outlined text-primary text-4xl drop-shadow-xl"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            location_on
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-stone-900/90 backdrop-blur-md p-4 rounded-xl text-[11px] font-bold shadow-xl border border-outline-variant/20 flex items-center gap-3">
          <span className="material-symbols-outlined text-stone-400 text-lg">
            map
          </span>
          <span className="text-on-surface font-body truncate">
            241 Riverway Drive, District 4
          </span>
        </div>
      </div>
    </section>
  );
};

export default MapPreview;
