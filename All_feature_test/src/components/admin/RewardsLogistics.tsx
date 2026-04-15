import React from "react";

export const RewardRequestsSidebar = () => {
  return (
    <div className="space-y-8">
      {/* Pending Requests Column */}
      <div className="bg-stone-50 dark:bg-stone-900 rounded-[40px] p-10 border border-stone-100 dark:border-stone-800 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-sm font-black font-headline uppercase tracking-[0.2em] text-on-surface">Pending Requests</h3>
          <span className="bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg shadow-primary/20">08</span>
        </div>
        <div className="space-y-6">
          {[
            { name: "Marcus Chen", item: "Premium Water Bottle", pts: "800 pts", avatar: "MC", color: "bg-amber-100 text-amber-700" },
            { name: "Sarah Jenkins", item: "HydroCivic T-Shirt (M)", pts: "450 pts", avatar: "SJ", color: "bg-primary/10 text-primary" },
          ].map((request, i) => (
            <div key={i} className="bg-white dark:bg-stone-950 p-6 rounded-3xl flex gap-5 items-start border border-stone-100 dark:border-stone-800 shadow-sm hover:shadow-md transition-all group">
              <div className={`w-12 h-12 rounded-2xl ${request.color} flex items-center justify-center font-black text-xs group-hover:scale-110 transition-transform`}>
                {request.avatar}
              </div>
              <div className="flex-1">
                <p className="text-sm font-black font-headline text-on-surface group-hover:text-primary transition-colors">{request.name}</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-stone-400 mt-1">{request.item} • {request.pts}</p>
                <div className="flex gap-2 mt-4">
                  <button className="px-4 py-2 bg-primary text-white text-[10px] font-black rounded-xl hover:bg-stone-900 transition-all active:scale-95 shadow-lg shadow-primary/10">Approve</button>
                  <button className="px-4 py-2 bg-stone-50 dark:bg-stone-800 text-stone-500 text-[10px] font-black rounded-xl hover:bg-white dark:hover:bg-stone-700 transition-all active:scale-95">Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-10 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-stone-500 hover:text-primary transition-colors">
          View All Requests
        </button>
      </div>

      {/* Distribution History */}
      <div className="bg-white dark:bg-stone-900 rounded-[40px] p-10 border border-stone-100 dark:border-stone-800 shadow-[0_24px_48px_rgba(27,28,28,0.04)]">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-8">Recent Distribution</h3>
        <div className="space-y-8">
          {[
            { id: "#99214", loc: "Shipped to East District Hub", status: "In Transit", icon: "local_shipping", color: "text-primary" },
            { id: "#99210", loc: "Delivered to Central Office", status: "Delivered", icon: "check_circle", color: "text-stone-400" },
            { id: "#99198", loc: "Delivered to User Home", status: "Delivered", icon: "check_circle", color: "text-stone-400" },
          ].map((history, i) => (
            <div key={i} className="flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-2xl bg-stone-50 dark:bg-stone-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-stone-400 text-lg group-hover:text-primary transition-colors">{history.icon}</span>
                </div>
                <div>
                  <p className="text-sm font-black font-headline text-on-surface group-hover:text-primary transition-colors">Order {history.id}</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-stone-400 mt-1">{history.loc}</p>
                </div>
              </div>
              <span className={`text-[10px] font-black uppercase tracking-widest ${history.color}`}>{history.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const DispatchTable = () => {
  const dispatchData = [
    { citizen: "Linda Wright", district: "Harbor District", item: "Reusable Tote Bag", date: "Oct 12, 2023", status: "Ready" },
    { citizen: "Roberto Mendoza", district: "Crystal Heights", item: "HydroCivic T-Shirt (L)", date: "Oct 11, 2023", status: "Ready" },
    { citizen: "Sanjay Kumar", district: "Emerald Valley", item: "HydroCivic T-Shirt (XL)", date: "Oct 11, 2023", status: "On Hold" },
  ];

  return (
    <div className="bg-white dark:bg-stone-900 rounded-[40px] overflow-hidden shadow-[0_24px_48px_rgba(27,28,28,0.04)] border border-stone-100 dark:border-stone-800">
      <div className="p-8 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between bg-stone-50/30 dark:bg-stone-800/20">
        <h3 className="text-xl font-black font-headline tracking-tighter uppercase">Ready for Dispatch</h3>
        <div className="flex gap-4">
          <button className="px-6 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-100 dark:border-stone-700 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white dark:hover:bg-stone-700 transition-all active:scale-95">Export Logistics CSV</button>
          <button className="px-6 py-3 bg-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-stone-900 transition-all active:scale-95 shadow-lg shadow-primary/20">Bulk Dispatch</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50/50 dark:bg-stone-800/30">
              <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Citizen</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Reward Item</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Redemption Date</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Status</th>
              <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
            {dispatchData.map((row, i) => (
              <tr key={i} className="hover:bg-primary/[0.02] dark:hover:bg-primary/[0.05] transition-all group cursor-pointer">
                <td className="px-10 py-8">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary-container/30 text-primary text-[11px] font-black flex items-center justify-center group-hover:scale-110 transition-transform">
                      {row.citizen.split(' ').map(n=>n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-black font-headline text-on-surface group-hover:text-primary transition-colors">{row.citizen}</p>
                      <p className="text-[10px] font-black uppercase tracking-widest text-stone-400 mt-1">{row.district}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-8 text-sm font-black font-headline tracking-tight text-on-surface-variant">
                  {row.item}
                </td>
                <td className="px-8 py-8 text-[10px] font-black uppercase tracking-widest text-stone-400">
                  {row.date}
                </td>
                <td className="px-8 py-8">
                  <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${
                    row.status === 'Ready' ? 'bg-secondary-container text-on-secondary-container' : 'bg-tertiary-fixed text-on-tertiary-fixed'
                  }`}>
                    {row.status}
                  </span>
                </td>
                <td className="px-10 py-8 text-right">
                  <button className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline hover:scale-105 active:scale-95 transition-all">
                    Mark as Shipped
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
