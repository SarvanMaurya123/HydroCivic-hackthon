import React from "react";

const SustainabilitySection = () => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-stone-900 text-white p-12 md:p-16 flex flex-col xl:flex-row items-center gap-12 group">
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-30 pointer-events-none group-hover:scale-110 transition-transform duration-700">
        <div className="w-full h-full bg-gradient-to-l from-primary via-primary/5 to-transparent"></div>
      </div>
      <div className="z-10 flex-1 space-y-6">
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-4 inline-block font-headline">
          Sustainability Impact
        </span>
        <h2 className="text-5xl md:text-6xl font-black font-headline tracking-tighter uppercase leading-none opacity-90">
          42,000 Gallons Saved
        </h2>
        <p className="text-stone-400 text-lg max-w-2xl font-medium leading-relaxed">
          Your proactive reporting has prevented significant water loss across
          the civic network this year. You've personally saved enough water to
          fill an Olympic-sized pool halfway.
        </p>
      </div>
      <div className="z-10 w-full xl:w-96">
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
          <div className="flex items-center gap-5 mb-8">
            <span className="material-symbols-outlined text-4xl text-primary drop-shadow-[0_0_15px_rgba(30,109,30,0.5)]">
              forest
            </span>
            <span className="text-sm font-black uppercase tracking-widest font-headline">
              Environmental Rank: Diamond
            </span>
          </div>
          <div className="space-y-4">
            <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden shadow-inner">
              <div className="bg-primary h-full w-[85%] rounded-full shadow-[0_0_15px_rgba(30,109,30,0.8)]"></div>
            </div>
            <p className="text-[9px] text-stone-400 font-black uppercase tracking-[0.2em] font-headline text-center">
              Next Tier: Earth Guardian (2.4k more points)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SustainabilitySection;
