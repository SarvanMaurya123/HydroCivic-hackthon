import React from "react";

const RewardsSidebar = () => {
  const badges = [
    {
      title: "Beginner Reporter",
      date: "Earned Jan 2024",
      icon: "emoji_events",
      color: "text-secondary-container",
      locked: false,
    },
    {
      title: "Active Citizen",
      date: "Earned Mar 2024",
      icon: "verified_user",
      color: "text-primary-container",
      locked: false,
    },
    {
      title: "Top Contributor",
      date: "Locked",
      icon: "workspace_premium",
      color: "text-tertiary",
      locked: true,
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Gift Eligibility Card */}
      <div className="bg-surface-container-highest p-8 rounded-xl relative overflow-hidden group border border-outline-variant/10 shadow-sm">
        <div className="relative z-10">
          <span className="material-symbols-outlined text-primary mb-4 block text-4xl">
            card_giftcard
          </span>
          <h3 className="text-2xl font-black font-headline mb-3 leading-tight text-on-surface">
            You are eligible for rewards based on your contributions
          </h3>
          <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">
            Your active participation has earned you a community voucher for
            local utility discounts.
          </p>
          <button className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold tracking-tight hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
            Claim My Reward
            <span className="material-symbols-outlined text-sm">
              arrow_forward
            </span>
          </button>
        </div>
        <div className="absolute -bottom-10 -right-10 opacity-10 group-hover:scale-110 transition-transform duration-700">
          <span className="material-symbols-outlined text-[200px]">
            water_damage
          </span>
        </div>
      </div>
      {/* Badges Section */}
      <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/10 shadow-sm">
        <h4 className="text-xs font-bold tracking-[0.2em] text-on-surface-variant uppercase mb-6">
          Achievement Badges
        </h4>
        <div className="flex flex-col gap-6">
          {badges.map((b, i) => (
            <div
              key={i}
              className={`flex items-center gap-4 ${b.locked ? "opacity-40 grayscale" : ""}`}
            >
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm border border-outline-variant/10">
                <span
                  className={`material-symbols-outlined ${b.color} text-2xl`}
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {b.icon}
                </span>
              </div>
              <div>
                <p className="font-bold text-on-surface text-sm">{b.title}</p>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">
                  {b.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RewardsSidebar;
