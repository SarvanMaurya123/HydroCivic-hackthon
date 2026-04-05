import React from "react";

const SystemStats = () => {
  return (
    <footer className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="md:col-span-2 p-6 rounded-2xl bg-primary/5 border border-primary/10 flex items-center gap-4">
        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
          <span className="material-symbols-outlined text-primary">verified</span>
        </div>
        <div>
          <h4 className="text-sm font-black font-headline uppercase tracking-tight">
            Emergency Protocol Active
          </h4>
          <p className="text-xs text-on-surface-variant font-body">
            Our technicians are dispatched 24/7 for high-priority
            infrastructure repairs.
          </p>
        </div>
      </div>
      <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/10 flex flex-col justify-center">
        <span className="text-[10px] font-black text-outline uppercase tracking-widest mb-1 font-headline">
          Avg. Response Time
        </span>
        <span className="text-2xl font-black text-on-surface font-headline tracking-tighter leading-none">
          42 Minutes
        </span>
      </div>
      <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/10 flex flex-col justify-center">
        <span className="text-[10px] font-black text-outline uppercase tracking-widest mb-1 font-headline">
          Active Teams
        </span>
        <span className="text-2xl font-black text-on-surface font-headline tracking-tighter leading-none">
          18 On-site
        </span>
      </div>
    </footer>
  );
};

export default SystemStats;
