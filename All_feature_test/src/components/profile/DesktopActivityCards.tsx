import React from "react";

const DesktopActivityCards = () => {
  const activities = [
    {
      title: "Leak Reported",
      description: "Confirmed fix at NW 14th Ave main line junction.",
      time: "2 Hours Ago",
      points: "+50",
      icon: "opacity",
      color: "primary",
    },
    {
      title: "Validation Bonus",
      description: "Successful peer validation of 12 citizen reports.",
      time: "Yesterday",
      points: "+120",
      icon: "verified",
      color: "secondary",
    },
    {
      title: "System Audit",
      description: "Annual pressure gauge calibration in Zone D.",
      time: "3 Days Ago",
      points: "+200",
      icon: "monitoring",
      color: "tertiary",
    },
  ];

  return (
    <div className="bg-surface-container-low rounded-3xl p-10 space-y-10 border border-outline-variant/10">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-black font-headline tracking-tighter uppercase leading-none">
            Recent Activity
          </h2>
          <p className="text-on-surface-variant text-xs font-medium">
            Your infrastructure impact over the last 30 days
          </p>
        </div>
        <button className="flex items-center text-primary text-[10px] font-black uppercase tracking-widest font-headline hover:underline">
          View Full History
          <span className="material-symbols-outlined ml-2 text-sm">
            chevron_right
          </span>
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {activities.map((activity, i) => (
          <div
            key={i}
            className="bg-surface-container-lowest p-8 rounded-2xl shadow-xl shadow-surface-dim/10 border-l-4 border-stone-200 hover:border-l-primary transition-all duration-300 group cursor-pointer"
          >
            <div className="flex justify-between items-start mb-6">
              <span className="bg-surface-container-low p-3 rounded-xl text-primary shadow-sm group-hover:scale-105 transition-transform duration-500">
                <span className="material-symbols-outlined text-2xl">
                  {activity.icon}
                </span>
              </span>
              <span className="text-[9px] font-black uppercase tracking-widest text-outline/50 font-headline">
                {activity.time}
              </span>
            </div>
            <h4 className="font-black text-on-surface uppercase tracking-tight font-headline mb-2 leading-none">
              {activity.title}
            </h4>
            <p className="text-xs text-on-surface-variant font-medium leading-relaxed mb-6">
              {activity.description}
            </p>
            <div className="pt-6 border-t border-outline-variant/10 flex items-center text-primary font-black uppercase tracking-widest text-[10px] font-headline">
              <span className="material-symbols-outlined text-sm mr-2">
                add_circle
              </span>
              {activity.points} Points
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DesktopActivityCards;
