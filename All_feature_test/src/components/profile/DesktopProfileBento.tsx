import React from "react";

const DesktopProfileBento = () => {
  return (
    <div className="grid grid-cols-12 gap-8 items-stretch">
      {/* Profile Card */}
      <div className="col-span-12 xl:col-span-5 bg-surface-container-lowest rounded-3xl p-10 flex flex-col items-center text-center shadow-2xl shadow-surface-dim/10 border border-outline-variant/10 group transition-all duration-500 hover:shadow-primary/5">
        <div className="relative group/avatar">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-surface-container-low mb-6 shadow-xl transition-transform group-hover/avatar:scale-105 duration-500">
            <img
              alt="Marcus Thorne"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD21U2g8PH6Nvme_UidYq_dpCwnXWzgEMawiinB_Y3NKrpBpB5ViRcLknens4EVv_pujObxnFBEhS6u1BVq9dcy_axS9yjx0ixpkGjsDke0ywW-rLJ6jHD9Nj8M1lWUovmMoKy0nj_Rgf75EuObCamA4VT_2OvEYpWBRjTa9Kphz97IGvdGBYvjK4x7oLkZClSucnAPRDf2gigMZqtvmDMe5H6nPqGKDERB2zpYDQk2rR_sYDj8LUg9IJMAaDEar9UhWGWIWrk7WW0"
            />
          </div>
          <button className="absolute bottom-2 right-2 bg-primary text-on-primary p-2.5 rounded-full shadow-lg border-2 border-white hover:scale-110 transition-transform active:scale-95">
            <span className="material-symbols-outlined text-sm font-black">
              edit
            </span>
          </button>
        </div>
        <h1 className="text-4xl font-black font-headline tracking-tighter text-on-surface uppercase leading-none mb-2">
          Marcus Thorne
        </h1>
        <div className="flex items-center text-on-surface-variant font-black uppercase tracking-widest text-[10px] font-headline mb-8">
          <span className="material-symbols-outlined text-sm mr-2 text-primary">
            location_on
          </span>
          <span>Portland, Oregon</span>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <span className="px-4 py-2 bg-secondary/10 text-secondary text-[9px] font-black font-headline uppercase tracking-widest rounded-full border border-secondary/20">
            Community Lead
          </span>
          <span className="px-4 py-2 bg-primary/10 text-primary text-[9px] font-black font-headline uppercase tracking-widest rounded-full border border-primary/20">
            Verified Citizen
          </span>
        </div>
      </div>

      {/* Bento Right Stats & Highlight */}
      <div className="col-span-12 xl:col-span-7 grid grid-cols-2 gap-8">
        {/* Stat 1: Contributions */}
        <div className="col-span-2 sm:col-span-1 bg-surface-container-lowest rounded-3xl p-10 flex flex-col justify-between shadow-2xl shadow-surface-dim/10 border border-outline-variant/10 group">
          <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant font-headline">
            Total Contributions
          </span>
          <div className="mt-6">
            <h2 className="text-7xl font-black font-headline tracking-tighter text-primary leading-none">
              1,284
            </h2>
            <p className="text-xs text-outline font-black uppercase tracking-widest mt-4 font-headline">
              Water reports & audits
            </p>
          </div>
          <div className="mt-8 flex items-center text-primary font-black uppercase tracking-widest text-[10px] font-headline group-hover:translate-x-1 transition-transform">
            <span className="material-symbols-outlined text-sm mr-2 leading-none">
              trending_up
            </span>
            <span>12% Increase This Month</span>
          </div>
        </div>

        {/* Stat 2: Rewards */}
        <div className="col-span-2 sm:col-span-1 bg-surface-container-lowest rounded-3xl p-10 flex flex-col justify-between shadow-2xl shadow-surface-dim/10 border border-outline-variant/10 group">
          <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant font-headline">
            Rewards Earned
          </span>
          <div className="mt-6">
            <h2 className="text-7xl font-black font-headline tracking-tighter text-secondary leading-none">
              $450.00
            </h2>
            <p className="text-xs text-outline font-black uppercase tracking-widest mt-4 font-headline">
              Utility credits applied
            </p>
          </div>
          <div className="mt-8">
            <button className="w-full py-4 bg-secondary/10 text-secondary rounded-xl text-[9px] font-black font-headline uppercase tracking-[0.2em] hover:bg-secondary hover:text-white transition-all active:scale-95 border border-secondary/20 shadow-lg shadow-black/5">
              Redeem Credits
            </button>
          </div>
        </div>

        {/* Highlight Card: Top Contributor */}
        <div className="col-span-2 bg-primary text-white rounded-3xl p-8 flex items-center justify-between shadow-2xl shadow-primary/30 relative overflow-hidden group">
          <div className="flex items-center relative z-10">
            <div className="bg-white/20 p-4 rounded-full mr-8 backdrop-blur-md shadow-inner group-hover:scale-110 transition-transform duration-500">
              <span
                className="material-symbols-outlined text-4xl leading-none"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                workspace_premium
              </span>
            </div>
            <div>
              <h3 className="font-black text-2xl font-headline tracking-tighter uppercase leading-none mb-2">
                Top Contributor Status
              </h3>
              <p className="text-white/80 text-xs font-medium max-w-sm leading-relaxed">
                You are currently among the top 5% of active civic contributors
                this quarter.
              </p>
            </div>
          </div>
          <span className="material-symbols-outlined text-7xl opacity-20 absolute -right-2 -bottom-2 font-black">
            stat_3
          </span>
        </div>
      </div>
    </div>
  );
};

export default DesktopProfileBento;
