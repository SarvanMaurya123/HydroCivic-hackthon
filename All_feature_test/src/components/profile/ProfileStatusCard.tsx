import React from "react";

const ProfileStatusCard = () => {
  return (
    <section className="bg-primary text-white p-8 rounded-3xl relative overflow-hidden flex items-center justify-between group cursor-pointer active:scale-[0.98] transition-all duration-300 shadow-xl shadow-primary/20">
      <div className="relative z-10">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/70 mb-2 font-headline">
          Status Level
        </p>
        <h3 className="text-2xl font-black font-headline tracking-tighter uppercase leading-none">
          Aqua Guardian Gold
        </h3>
        <p className="text-xs text-white/80 mt-3 font-medium max-w-[200px] leading-relaxed">
          You're eligible for the municipal water rebate program.
        </p>
      </div>
      <div className="relative z-10 bg-white/20 p-4 rounded-full backdrop-blur-md shadow-inner">
        <span
          className="material-symbols-outlined text-white text-4xl"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          stars
        </span>
      </div>
      {/* Decorative water pattern */}
      <div className="absolute -right-8 -bottom-8 opacity-10 transition-transform group-hover:scale-110 duration-700 pointer-events-none">
        <span className="material-symbols-outlined text-[160px]">
          water_drop
        </span>
      </div>
    </section>
  );
};

export default ProfileStatusCard;
