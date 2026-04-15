import React from "react";

const MilestoneProgress = () => {
  return (
    <div className="sm:col-span-3 bg-primary-container/10 p-8 rounded-xl border border-primary-container/20 shadow-sm relative overflow-hidden">
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
        <div>
          <h3 className="text-xl font-bold font-headline text-on-primary-container">
            Next Milestone: Elite Guardian
          </h3>
          <p className="text-on-secondary-container text-sm mt-1">
            Submit 8 more verified reports to unlock.
          </p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-black text-on-primary-container font-headline">
            72%
          </span>
        </div>
      </div>
      <div className="w-full h-4 bg-surface-container-low rounded-full overflow-hidden relative">
        <div className="h-full bg-primary-container rounded-full w-[72%] shadow-[0_0_12px_rgba(95,173,86,0.4)] transition-all duration-1000 ease-out"></div>
      </div>
    </div>
  );
};

export default MilestoneProgress;
