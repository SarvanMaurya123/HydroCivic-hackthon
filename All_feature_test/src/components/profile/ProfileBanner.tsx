import React from "react";

const ProfileBanner = () => {
  return (
    <section className="bg-surface-container-lowest rounded-3xl p-10 flex flex-col md:flex-row gap-10 items-center relative overflow-hidden shadow-2xl shadow-surface-dim/10 border border-outline-variant/10 group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
      <div className="relative">
        <div className="w-40 h-40 md:w-56 md:h-56 rounded-2xl overflow-hidden shadow-2xl shadow-black/10 ring-8 ring-surface-container-low transition-transform group-hover:scale-105 duration-500">
          <img
            alt="Elena Rodriguez"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC639xiyEX1ANDF_pv-Ij9CXzd_J-7cyMu10AHGKlTHfUUYAvVfpiiIPB5n8_xalDZKDCfJeq6bvnCIqibhmSLIiMisBkY_C0tlBMRyg4oA2EQqWSzv1pjM3jAkccDNDsJ17iQbWeHxuwrG6gDxsqnX3wPwKG41aWtJ7xI2cCsC6MqHNf2Tq5n7XlkpOUNuoXO45ovpscUAFfJGKQ7cx6gmTStHHta6Mr5JMJiKHaxCHOYesmFen7Nzv1TKKBQafB0-9qnrBcEG6Zo"
          />
        </div>
        <button className="absolute -bottom-3 -right-3 bg-primary text-white p-3 rounded-xl shadow-xl border-2 border-white hover:scale-110 active:scale-95 transition-transform">
          <span className="material-symbols-outlined text-lg font-black">
            edit
          </span>
        </button>
      </div>
      <div className="flex-1 space-y-6">
        <div>
          <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-4 inline-block font-headline border border-primary/20">
            Active Contributor
          </span>
          <h2 className="text-5xl font-black text-on-surface tracking-tighter uppercase leading-none mb-3 font-headline">
            Elena Rodriguez
          </h2>
          <div className="flex items-center gap-3 text-on-surface-variant font-black uppercase tracking-widest text-[10px] font-headline">
            <span className="material-symbols-outlined text-sm text-primary">
              location_on
            </span>
            <span>Lakeside District, Metro City</span>
          </div>
        </div>
        <p className="text-on-surface-variant leading-relaxed max-w-lg text-sm font-medium">
          Dedicated to ensuring water sustainability in the Lakeside District.
          Since joining HydroCivic in 2023, Elena has helped identify 24
          critical infrastructure leaks.
        </p>
        <div className="pt-4 flex flex-wrap gap-4">
          <button className="bg-primary text-white px-8 py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:opacity-90 transition-all active:scale-95 font-headline shadow-xl shadow-primary/20">
            Message Team
          </button>
          <button className="bg-surface-container-low text-on-surface px-8 py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-surface-container-highest transition-all active:scale-95 font-headline border border-outline-variant/10">
            Edit Profile
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProfileBanner;
