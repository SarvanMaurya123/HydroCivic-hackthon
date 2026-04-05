import React from "react";

const AchievementSidebar = () => {
  const achievements = [
    {
      title: "Leak Detective",
      icon: "water_lux",
      bg: "bg-secondary-container",
      text: "text-on-secondary-container",
      locked: false,
    },
    {
      title: "Green Guardian",
      icon: "eco",
      bg: "bg-primary-fixed",
      text: "text-on-primary-fixed-variant",
      locked: false,
    },
    {
      title: "Infrastructure Pro",
      icon: "security",
      bg: "bg-surface-container-highest",
      text: "text-outline",
      locked: true,
    },
  ];

  const activities = [
    {
      title: "Reported Main Pipe Leak",
      detail: "32nd Ave & Park St • Under Investigation",
      time: "Today, 9:41 AM",
      color: "bg-primary",
    },
    {
      title: "Earned 'Eagle Eye' Badge",
      detail: "3 consecutive verified reports",
      time: "Yesterday, 4:15 PM",
      color: "bg-primary-fixed-dim",
    },
    {
      title: "Redeemed Coffee Voucher",
      detail: "Lakeside Coffee Co. • 200 Tokens",
      time: "Oct 24, 2024",
      color: "bg-secondary-fixed",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Achievements Grid */}
      <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 shadow-xl shadow-surface-dim/5">
        <div className="flex items-center justify-between mb-8">
          <h4 className="font-black text-[10px] uppercase tracking-[0.3em] text-on-surface font-headline">
            Achievements
          </h4>
          <span className="text-[9px] font-black uppercase tracking-widest text-primary cursor-pointer hover:underline font-headline">
            See all
          </span>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {achievements.map((ach, i) => (
            <div
              key={i}
              className={`flex flex-col items-center gap-3 group ${
                ach.locked ? "opacity-30 grayscale" : ""
              }`}
            >
              <div
                className={`w-16 h-16 ${ach.bg} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}
              >
                <span
                  className={`material-symbols-outlined ${ach.text} text-3xl`}
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {ach.icon}
                </span>
              </div>
              <span className="text-[9px] font-black uppercase tracking-tighter text-center leading-tight font-headline">
                {ach.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Impact Map */}
      <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-2xl shadow-surface-dim/10 border border-outline-variant/10 group">
        <div className="p-6">
          <h4 className="font-black text-[10px] uppercase tracking-[0.3em] text-on-surface font-headline mb-1">
            Recent Impact Area
          </h4>
          <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest font-headline">
            Primary focus: Metro District Central
          </p>
        </div>
        <div className="h-48 w-full bg-surface-container relative">
          <img
            alt="Impact Map"
            className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-[2000ms]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvUyTv2Z9GVf_tsEM_1HjuQjrOw4iMHXLYbldUvuw96PYaqeZiSb6rclnUO5g_4WR28-bvdQMhqUfHoF2cxPySUXgQa4ed6WLn7mhM9rmbtKH9QQ29YLy6Rebil-4-EFEWFGACAqLOpCZlRnOGh9PBy0V5IzRG_oCm5YhrhAmdrQA__6jYNAADm8m9cynCMOWK6odk_7oIiiBSJaduGfbt2HdE34Php8CX_IjVNeqPorDz0ehOuMWLiZhntrN2yY2_pIRKfkUULso"
          />
          <div className="absolute inset-0 bg-primary/5 pointer-events-none"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center animate-pulse">
              <div className="w-4 h-4 bg-primary rounded-full ring-4 ring-white shadow-xl"></div>
            </div>
          </div>
        </div>
        <div className="p-4 bg-surface-container-low text-center border-none">
          <p className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest font-headline">
            Last report: 2 hours ago • Verified
          </p>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 shadow-xl shadow-surface-dim/5">
        <h4 className="font-black text-[10px] uppercase tracking-[0.3em] text-on-surface font-headline mb-8">
          Recent Activity
        </h4>
        <div className="space-y-8">
          {activities.map((act, i) => (
            <div key={i} className="flex gap-5 group">
              <div
                className={`w-2.5 h-2.5 rounded-full ${act.color} mt-1 shrink-0 shadow-lg group-hover:scale-125 transition-transform`}
              ></div>
              <div className="text-left">
                <p className="text-sm font-black uppercase tracking-tight text-on-surface font-headline leading-none mb-1">
                  {act.title}
                </p>
                <p className="text-[10px] text-on-surface-variant font-medium leading-relaxed">
                  {act.detail}
                </p>
                <p className="text-[9px] text-outline font-black uppercase tracking-widest mt-2 font-headline">
                  {act.time}
                </p>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-10 py-4 text-[9px] font-black uppercase tracking-[0.2em] text-outline border-t border-outline-variant/10 hover:text-primary transition-colors font-headline">
          Load More History
        </button>
      </div>
    </div>
  );
};

export default AchievementSidebar;
