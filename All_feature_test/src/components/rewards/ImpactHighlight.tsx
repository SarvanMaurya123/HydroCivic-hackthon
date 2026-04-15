import React from "react";

const ImpactHighlight = () => {
  return (
    <section className="bg-primary text-white rounded-3xl p-10 relative overflow-hidden shadow-2xl shadow-primary/20 min-h-[400px] flex flex-col justify-center">
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-8 border border-white/10">
          <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
          <span className="text-[10px] font-black uppercase tracking-widest">
            Live Impact Tracking
          </span>
        </div>

        <h3 className="text-6xl font-black font-headline tracking-tighter mb-4 leading-none">
          1,248
        </h3>
        <p className="text-xl font-bold font-headline mb-8 opacity-90 tracking-tight">
          Infrastructure reports verified across the city this quarter.
        </p>

        <div className="flex flex-wrap gap-8 items-center border-t border-white/10 pt-8">
          <div>
            <p className="text-3xl font-black font-headline tracking-tighter">
              142
            </p>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mt-1">
              Your Contributions
            </p>
          </div>
          <div className="w-px h-10 bg-white/10 hidden sm:block"></div>
          <div>
            <p className="text-3xl font-black font-headline tracking-tighter">
              14.2k
            </p>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mt-1">
              Gallons Saved
            </p>
          </div>
          <div className="w-px h-10 bg-white/10 hidden sm:block"></div>
          <div>
            <p className="text-3xl font-black font-headline tracking-tighter">
              Top 1%
            </p>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mt-1">
              Global Rank
            </p>
          </div>
        </div>

        <button className="mt-12 bg-white text-primary px-8 py-4 rounded-2xl font-bold hover:shadow-xl transition-all active:scale-95 text-sm uppercase tracking-widest font-headline">
          Download Impact Certificate
        </button>
      </div>

      {/* Decorative Water Drops */}
      <div className="absolute right-[-10%] top-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute left-[40%] bottom-[-20%] w-96 h-96 bg-white/5 rounded-full blur-[100px]"></div>
    </section>
  );
};

export default ImpactHighlight;
