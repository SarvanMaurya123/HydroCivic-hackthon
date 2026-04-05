import React from "react";

const PendingRewards = () => {
  const pendingRequests = [
    {
      name: "Elena Rodriguez",
      count: 142,
      reward: "T-Shirt",
      image: "person",
    },
    {
      name: "Marcus Chen",
      count: 89,
      reward: "Cap",
      image: "person",
    },
    {
      name: "Sarah Miller",
      count: 215,
      reward: "Water Bottle",
      image: "person",
    },
  ];

  return (
    <section className="bg-white dark:bg-stone-900 rounded-3xl shadow-sm border border-stone-100 dark:border-stone-800 overflow-hidden mb-12">
      <div className="p-8 border-b border-stone-100 dark:border-stone-800 flex justify-between items-center bg-stone-50/50 dark:bg-stone-950/50">
        <div>
          <h3 className="text-xl font-black font-headline text-on-surface leading-none">
            Pending Reward Requests
          </h3>
          <p className="text-[10px] text-stone-400 font-black uppercase tracking-widest mt-1">
            Citizen eligibility queue
          </p>
        </div>
        <button className="text-primary text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-primary/5 px-4 py-2 rounded-xl transition-all">
          Manage Rewards <span className="material-symbols-outlined text-sm">chevron_right</span>
        </button>
      </div>

      <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {pendingRequests.map((request, i) => (
          <div
            key={i}
            className="flex items-center gap-4 p-5 bg-stone-50/50 dark:bg-stone-800/30 rounded-2xl border border-stone-100 dark:border-stone-800 transition-all hover:scale-[1.02] hover:shadow-md cursor-pointer group"
          >
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
              <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                {request.image}
              </span>
            </div>
            <div>
              <p className="font-black text-on-surface font-headline leading-tight">
                {request.name}
              </p>
              <p className="text-[10px] text-stone-500 font-bold uppercase tracking-widest mt-1">
                {request.count} reports •{" "}
                <span className="text-primary font-black">
                  Eligible: {request.reward}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PendingRewards;
