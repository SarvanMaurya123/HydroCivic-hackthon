import React from "react";

const ProfileActivityList = () => {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-black tracking-tighter uppercase font-headline">
          Recent Activity
        </h2>
        <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline font-headline">
          View all
        </button>
      </div>
      <div className="space-y-0.5 overflow-hidden rounded-2xl shadow-xl shadow-surface-dim/20 border border-outline-variant/10">
        {/* Activity Item 1 */}
        <div className="bg-surface-container-low p-5 flex items-center justify-between group transition-all hover:bg-surface-container cursor-pointer">
          <div className="flex items-center space-x-4">
            <div className="bg-surface-container-lowest p-3 rounded-xl text-primary shadow-sm group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-xl">
                report_problem
              </span>
            </div>
            <div className="text-left">
              <p className="text-sm font-black uppercase tracking-tight font-headline leading-none mb-1">
                Leak Reported
              </p>
              <p className="text-[10px] text-on-surface-variant font-medium">
                North Canal Street • 2 days ago
              </p>
            </div>
          </div>
          <span className="text-[10px] font-black text-primary px-2 py-1 bg-primary/10 rounded-lg font-headline">
            +15 PTS
          </span>
        </div>
        {/* Activity Item 2 */}
        <div className="bg-surface-container-low p-5 flex items-center justify-between group transition-all hover:bg-surface-container cursor-pointer">
          <div className="flex items-center space-x-4">
            <div className="bg-surface-container-lowest p-3 rounded-xl text-secondary shadow-sm group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-xl">
                analytics
              </span>
            </div>
            <div className="text-left">
              <p className="text-sm font-black uppercase tracking-tight font-headline leading-none mb-1">
                Usage Review
              </p>
              <p className="text-[10px] text-on-surface-variant font-medium">
                Residential Dashboard • 5 days ago
              </p>
            </div>
          </div>
          <span className="text-[10px] font-black text-on-surface-variant px-3 py-1 bg-surface-container-lowest rounded-lg font-headline uppercase">
            View
          </span>
        </div>
      </div>
    </section>
  );
};

export default ProfileActivityList;
