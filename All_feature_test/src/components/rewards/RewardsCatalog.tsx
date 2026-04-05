import React from "react";

const RewardsCatalog = () => {
  const rewards = [
    {
      title: "15% Off Water Bill",
      description: "Apply to next month's municipal utility bill.",
      points: "1,200 pts",
      icon: "receipt_long",
      color: "text-primary",
      status: "Available",
    },
    {
      title: "Plant a Tree",
      description: "Donate points to the Urban Forest Initiative.",
      points: "800 pts",
      icon: "park",
      color: "text-tertiary",
      status: "Available",
    },
  ];

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-on-surface">
          Available Rewards
        </h2>
        <div className="flex space-x-2">
          <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            Discounts
          </span>
          <span className="bg-surface-container-high text-on-surface-variant px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            Charity
          </span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rewards.map((r, i) => (
          <div
            key={i}
            className="flex items-center p-4 bg-surface-container-lowest rounded-xl border border-outline-variant/10 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
          >
            <div className="w-16 h-16 rounded-lg bg-surface-container-low flex items-center justify-center mr-4 group-hover:bg-primary/5 transition-colors">
              <span className={`material-symbols-outlined ${r.color}`}>
                {r.icon}
              </span>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-on-surface">{r.title}</h4>
              <p className="text-xs text-on-surface-variant">{r.description}</p>
            </div>
            <div className="text-right">
              <span className="block font-bold text-primary">{r.points}</span>
              <span className="text-[10px] uppercase font-bold tracking-tighter text-on-surface-variant">
                {r.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RewardsCatalog;
