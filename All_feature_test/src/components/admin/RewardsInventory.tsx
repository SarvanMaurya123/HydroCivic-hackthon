import React from "react";

export const RewardsHeroStats = () => {
  return (
    <div className="grid grid-cols-12 gap-8 mb-12">
      {/* Ecosystem Summary */}
      <div className="col-span-12 lg:col-span-8 flex flex-col justify-between p-10 rounded-[40px] bg-primary text-white shadow-[0_32px_64px_rgba(30,109,30,0.2)] relative overflow-hidden group">
        <div className="relative z-10">
          <h2 className="text-5xl font-black font-headline tracking-tighter mb-4 uppercase">
            Rewards Ecosystem
          </h2>
          <p className="text-primary-fixed/80 text-lg max-w-xl font-medium leading-relaxed">
            Encouraging civic water stewardship through performance-based tangible rewards. Monthly target progress: <span className="text-white font-black">84%</span>.
          </p>
        </div>
        
        <div className="mt-12 flex flex-wrap gap-16 relative z-10">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-fixed/60 mb-2">Distributed This Month</p>
            <p className="text-5xl font-black font-headline tracking-tighter">1,248</p>
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-fixed/60 mb-2">Points Redeemed</p>
            <p className="text-5xl font-black font-headline tracking-tighter">425k</p>
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-fixed/60 mb-2">New Signups</p>
            <p className="text-5xl font-black font-headline tracking-tighter">+12%</p>
          </div>
        </div>

        {/* Decorative SVG Pattern */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
      </div>

      {/* Top Districts Leaderboard */}
      <div className="col-span-12 lg:col-span-4 bg-white dark:bg-stone-900 p-10 rounded-[40px] shadow-[0_24px_48px_rgba(27,28,28,0.04)] border border-stone-100 dark:border-stone-800 flex flex-col">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-8">Top District Performance</h3>
        <div className="space-y-6 flex-1">
          {[
            { id: "01", name: "Emerald Valley", pts: "420 pts avg", color: "bg-primary-container/20 text-primary" },
            { id: "02", name: "Crystal Heights", pts: "385 pts avg", color: "bg-stone-100 dark:bg-stone-800 text-stone-500" },
            { id: "03", name: "Harbor District", pts: "312 pts avg", color: "bg-stone-100 dark:bg-stone-800 text-stone-500" },
          ].map((district) => (
            <div key={district.id} className="flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-2xl ${district.color} flex items-center justify-center font-black text-xs transition-all group-hover:scale-110`}>
                  {district.id}
                </div>
                <span className="text-sm font-black font-headline text-on-surface group-hover:text-primary transition-colors">{district.name}</span>
              </div>
              <span className="text-sm font-black text-primary font-headline tracking-tight">{district.pts}</span>
            </div>
          ))}
        </div>
        <button className="w-full mt-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-primary border border-primary/10 rounded-2xl hover:bg-primary hover:text-white transition-all active:scale-95">
          View Full Leaderboard
        </button>
      </div>
    </div>
  );
};

export const RewardInventoryGrid = () => {
  const items = [
    {
      id: 1,
      name: "HydroCivic T-Shirt",
      points: 450,
      stock: 142,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBted1vlPebd4QnOG4EiUZUTvkkfEQaaphoEH03JJ285qmtp5jQ6SEUEhY3ryafrNkg7Bb46De8x7wo_eAnJ66y0QjLoVv4V41Pznzbmu9SB_WaSFhrN7DJiJ9ii9rjOnwt_KlybrJbVwq9b3mA2QtuROoHuvb_1Nia8KaLwOEdsMURDDKpRZlCqlBdRCgL34uMeaWWQeq8Tng-KUhVDQ15szjw0KcpkyQXrscE_8Vt9GhRev-o4ZH2U9ow69FU8y8RKPa2PYzmg_o",
      status: "In Stock",
    },
    {
      id: 2,
      name: "Premium Water Bottle",
      points: 800,
      stock: 12,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXc_oTtLO1WjgSuOTJpUx_w8GQ37yWwAQZ1tYpUPW_3RB4d-6ZxqKP85o07Rj40QAi4raMVYN8ME4Q8MyxKde0pD11n495SOr9C7r4TEFXEUAs4cV0FSd9nCK9LqwGa9HGK4DcUXXVPCFdnWrrqRzAajsaJ9k08_WDklGJNWTaqLSgFF4MT56hvlDYKBQAKMG4lz26kRoFZfMHJero3uRmzPuFhsavY-w5V539Ti4q2NLxkalza2YSEG4TlH_VTI1vWsivMOzappo",
      status: "Low Stock",
    },
    {
      id: 3,
      name: "Reusable Tote Bag",
      points: 200,
      stock: 520,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7o6nhOolSVKNEwG0AoiyDKU80OvM6nxq3m6JfMpL7DXlqf7dwJN_z0UOhefEmTBz95-STw-PWeR_TDwdcLbcvGvkQL20vpcq5fo4OSx4jRSL7V3B0g-hQnjr6eXKzR9IxOASCas7xKwdYBQJ3JLc8qyak9cBV0sQT01H3iZEj9XlJMCP3__u8AV_17v1x8k9Oy9eiMgxn0iMHt00U_emA6JXWsX_8GzCzNRUeG1agbr1MKfc9Xup_wo2fMR8O6BkNKHmf5-htdmk",
      status: "In Stock",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-black font-headline tracking-tighter uppercase">Inventory Management</h3>
        <button className="bg-primary text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 hover:bg-stone-900 transition-all active:scale-95 shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined text-lg">add</span>
          Add New Item
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item) => (
          <div key={item.id} className="bg-white dark:bg-stone-900 rounded-[32px] overflow-hidden group shadow-[0_24px_48px_rgba(27,28,28,0.04)] border border-stone-100 dark:border-stone-800 transition-all hover:translate-y-[-8px] hover:shadow-2xl">
            <div className="h-56 bg-stone-100 dark:bg-stone-800 relative overflow-hidden">
              <img
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                src={item.image}
                alt={item.name}
              />
              <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black text-primary uppercase tracking-widest border border-primary/10 shadow-xl">
                {item.points} PTS
              </span>
            </div>
            <div className="p-8">
              <h4 className="font-black text-lg font-headline tracking-tight mb-2 text-on-surface">{item.name}</h4>
              <div className="flex items-center justify-between mb-8">
                <span className={`text-[10px] font-black uppercase tracking-widest ${item.status === 'Low Stock' ? 'text-error' : 'text-stone-400'}`}>
                  {item.status}: {item.stock} units
                </span>
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary ring-4 ring-primary/10"></div>
                  <div className="w-2 h-2 rounded-full bg-stone-300 dark:bg-stone-700"></div>
                  <div className="w-2 h-2 rounded-full bg-stone-900"></div>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 py-3 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-100 dark:border-stone-700 text-[10px] font-black uppercase tracking-widest hover:bg-white dark:hover:bg-stone-700 transition-all active:scale-95">Edit</button>
                <button className="flex-1 py-3 rounded-2xl bg-primary-container text-on-primary-container text-[10px] font-black uppercase tracking-widest hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-primary-container/20">
                  {item.status === 'Low Stock' ? 'Ordering...' : 'Restock'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
