interface Milestone {
  id: number;
  title: string;
  points: string;
  desc: string;
  status: "unlocked" | "current" | "locked";
  icon: string;
}

const milestones: Milestone[] = [
  {
    id: 1,
    title: "Eco Warrior",
    points: "1,200 PTS",
    desc: "Achieved for reporting 25+ verified leaks.",
    status: "unlocked",
    icon: "eco",
  },
  {
    id: 2,
    title: "Community Steward",
    points: "2,500 PTS",
    desc: "Achieved for high-accuracy infrastructure reporting.",
    status: "unlocked",
    icon: "groups",
  },
  {
    id: 3,
    title: "Infrastructure Hero",
    points: "5,000 PTS",
    desc: "Top 5% of municipal contributors.",
    status: "current",
    icon: "military_tech",
  },
  {
    id: 4,
    title: "Platinum Guardian",
    points: "10,000 PTS",
    desc: "Unlock municipal transit pass for 1 year.",
    status: "locked",
    icon: "workspace_premium",
  },
];

const BadgeSection = () => {
  return (
    <section className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold font-headline text-on-surface">
          Achievement Ladder
        </h3>
        <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/5 px-3 py-1 rounded-full">
          85% to next
        </span>
      </div>

      <div className="relative pl-8 space-y-10">
        {/* Vertical Line */}
        <div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-stone-100 dark:bg-stone-800"></div>

        {milestones.map((m) => (
          <div key={m.id} className="relative group">
            {/* Marker */}
            <div
              className={`absolute left-[-23px] top-1 w-4 h-4 rounded-full border-4 z-10 transition-all ${
                m.status === "unlocked"
                  ? "bg-primary border-primary/20"
                  : m.status === "current"
                  ? "bg-white border-primary shadow-[0_0_0_4px_rgba(30,109,30,0.1)]"
                  : "bg-white border-stone-200"
              }`}
            ></div>

            <div
              className={`p-5 rounded-2xl border transition-all ${
                m.status === "current"
                  ? "bg-white dark:bg-stone-900 border-primary shadow-xl shadow-primary/5"
                  : "bg-surface dark:bg-stone-950 border-stone-100 dark:border-stone-800 opacity-60"
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    m.status === "unlocked" || m.status === "current"
                      ? "bg-primary/10 text-primary"
                      : "bg-stone-100 text-stone-400"
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-2xl"
                    style={{
                      fontVariationSettings:
                        m.status === "unlocked" || m.status === "current"
                          ? "'FILL' 1"
                          : "",
                    }}
                  >
                    {m.icon}
                  </span>
                </div>
                <div className="flex-grow">
                  <div className="flex items-baseline justify-between mb-1">
                    <h5 className="font-bold text-on-surface text-sm">
                      {m.title}
                    </h5>
                    <span className="text-[10px] font-black text-primary tracking-tighter">
                      {m.points}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 font-medium leading-relaxed">
                    {m.desc}
                  </p>

                  {m.status === "current" && (
                    <div className="mt-4">
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">
                          Progress
                        </span>
                        <span className="text-[10px] font-black text-primary">
                          4,250 / 5,000
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-1000"
                          style={{ width: "85%" }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BadgeSection;
