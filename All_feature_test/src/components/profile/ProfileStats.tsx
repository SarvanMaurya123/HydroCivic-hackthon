import React from "react";

const ProfileStats = () => {
  return (
    <section className="grid grid-cols-2 gap-4">
      {/* Contributions Card */}
      <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-xl shadow-surface-dim/10 border border-outline-variant/10 flex flex-col justify-between aspect-square group transition-all duration-500 hover:shadow-2xl">
        <div className="space-y-4">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-2xl">
              volunteer_activism
            </span>
          </div>
          <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant font-headline">
            Total Contributions
          </p>
        </div>
        <div className="mt-auto">
          <span className="text-5xl font-black font-headline tracking-tighter text-on-surface leading-none">
            42
          </span>
          <p className="text-[10px] text-primary font-black uppercase tracking-widest mt-2 font-headline">
            Top 5% in district
          </p>
        </div>
      </div>

      {/* Impact Card */}
      <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-xl shadow-surface-dim/10 border border-outline-variant/10 flex flex-col justify-between aspect-square group transition-all duration-500 hover:shadow-2xl">
        <div className="space-y-4">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-2xl">opacity</span>
          </div>
          <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant font-headline">
            Area Impact
          </p>
        </div>
        <div className="mt-auto">
          <span className="text-2xl font-black font-headline tracking-tighter text-on-surface leading-none block uppercase">
            Saved 1,284m³
          </span>
          <p className="text-[10px] text-outline font-black uppercase tracking-widest mt-3 font-headline">
            Total water conserved
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProfileStats;
