import React from "react";

const AffectedZoneRanking = () => {
  const zones = [
    {
      id: "01",
      name: "District 7 (East Side)",
      reports: 142,
      percentage: "88%",
      color: "bg-error",
    },
    {
      id: "02",
      name: "Harbor Waterfront",
      reports: 98,
      percentage: "64%",
      color: "bg-primary-container",
    },
    {
      id: "03",
      name: "Industrial North",
      reports: 76,
      percentage: "45%",
      color: "bg-primary-container",
    },
    {
      id: "04",
      name: "Old Town Square",
      reports: 42,
      percentage: "30%",
      color: "bg-primary-container",
    },
  ];

  return (
    <div className="bg-white dark:bg-stone-900 p-8 rounded-3xl shadow-[0_24px_40px_rgba(27,28,28,0.06)] border border-stone-100 dark:border-stone-800 flex flex-col h-full overflow-hidden">
      <div className="mb-10">
        <h2 className="text-2xl font-black font-headline text-on-surface leading-none tracking-tighter">
          Most Affected Zones
        </h2>
        <p className="text-[10px] text-stone-400 font-black uppercase tracking-widest mt-2 leading-[1.6]">
          Ranking districts by report frequency.
        </p>
      </div>

      <div className="flex-1 space-y-8">
        {zones.map((zone) => (
          <div key={zone.id} className="flex items-center gap-6 group cursor-pointer transition-all hover:bg-stone-50/50 dark:hover:bg-stone-800/30 p-2 rounded-2xl mx-[-8px]">
            <div className="w-12 h-12 rounded-xl bg-stone-100 dark:bg-stone-800 flex items-center justify-center font-headline font-black text-on-surface-variant group-hover:bg-primary group-hover:text-white transition-all duration-300">
              {zone.id}
            </div>
            <div className="flex-1">
              <p className="text-sm font-black text-on-surface font-headline tracking-tight group-hover:text-primary transition-colors">
                {zone.name}
              </p>
              <div className="w-full h-2 bg-stone-100 dark:bg-stone-800 rounded-full mt-3 overflow-hidden shadow-inner">
                <div
                  className={`h-full ${zone.color} rounded-full transition-all duration-1000 group-hover:shadow-[0_0_8px_currentColor]`}
                  style={{ width: zone.percentage }}
                ></div>
              </div>
            </div>
            <div className="text-right min-w-[60px]">
              <p className={`text-lg font-black font-headline tracking-tighter ${zone.reports > 100 ? 'text-error' : 'text-on-surface'} group-hover:scale-110 transition-transform`}>
                {zone.reports}
              </p>
              <p className="text-[9px] font-black uppercase tracking-widest text-stone-400">
                Reports
              </p>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-10 w-full py-4 bg-stone-50 dark:bg-stone-800 text-stone-500 font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:bg-primary hover:text-white transition-all active:scale-95 shadow-sm">
        View All Districts
      </button>
    </div>
  );
};

export default AffectedZoneRanking;
