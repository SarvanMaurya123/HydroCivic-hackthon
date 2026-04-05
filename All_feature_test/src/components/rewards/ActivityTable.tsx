import React from "react";

const ActivityTable = () => {
  const activities = [
    {
      id: "#8821",
      name: "Verified Report #8821",
      type: "Issue Resolved",
      date: "Oct 24, 2023",
      points: "+250",
      icon: "check_circle",
      bg: "bg-primary-fixed/20",
      color: "text-primary",
    },
    {
      id: "#8820",
      name: "Gift Card Redemption",
      type: "Reward Claimed",
      date: "Oct 20, 2023",
      points: "-1,000",
      icon: "redeem",
      bg: "bg-secondary-fixed/20",
      color: "text-secondary",
      negative: true,
    },
    {
      id: "#8819",
      name: "Photo Verification Bonus",
      type: "High-Quality Proof",
      date: "Oct 18, 2023",
      points: "+50",
      icon: "photo_camera",
      bg: "bg-primary-fixed/20",
      color: "text-primary",
    },
  ];

  return (
    <div className="mt-16">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-6 bg-primary rounded-full"></span>
          <h3 className="text-2xl font-bold font-headline tracking-tighter text-on-surface">
            Recent Activity
          </h3>
        </div>
        <a
          className="text-sm font-bold text-primary hover:underline font-headline"
          href="#"
        >
          Download Statement
        </a>
      </div>
      <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-surface-container-low text-outline font-headline uppercase tracking-widest text-[10px] font-black">
              <th className="px-8 py-4">Transaction</th>
              <th className="px-8 py-4">Type</th>
              <th className="px-8 py-4">Date</th>
              <th className="px-8 py-4 text-right">Points</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container-low">
            {activities.map((act, i) => (
              <tr key={i} className="hover:bg-surface transition-colors">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-8 h-8 rounded ${act.bg} flex items-center justify-center ${act.color}`}
                    >
                      <span className="material-symbols-outlined text-lg">
                        {act.icon}
                      </span>
                    </div>
                    <span className="font-bold text-sm text-on-surface font-headline">
                      {act.name}
                    </span>
                  </div>
                </td>
                <td className="px-8 py-6 text-sm text-outline font-body">
                  {act.type}
                </td>
                <td className="px-8 py-6 text-sm text-outline font-body">
                  {act.date}
                </td>
                <td
                  className={`px-8 py-6 text-right font-black text-sm font-headline ${
                    act.negative ? "text-error" : "text-primary"
                  }`}
                >
                  {act.points}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityTable;
