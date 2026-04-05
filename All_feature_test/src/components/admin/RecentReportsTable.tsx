import React from "react";

const RecentReportsTable = () => {
  const reports = [
    {
      id: "#REP-8821",
      location: "North District, Sector 4",
      type: "Main Line Pressure Leak",
      severity: "Critical",
      status: "In Progress",
      reported: "24m ago",
      statusColor: "bg-orange-400",
      severityStyle: "bg-error/10 text-error",
    },
    {
      id: "#REP-8819",
      location: "West Avenue, Park Lane",
      type: "Failing Meter Hardware",
      severity: "Low",
      status: "Queued",
      reported: "1h 12m ago",
      statusColor: "bg-stone-300",
      severityStyle: "bg-stone-100 text-stone-500",
    },
    {
      id: "#REP-8815",
      location: "Old Town Junction",
      type: "Turbidity Increase",
      severity: "Medium",
      status: "Resolved",
      reported: "3h 45m ago",
      statusColor: "bg-primary",
      severityStyle: "bg-primary/10 text-primary",
    },
  ];

  return (
    <section className="bg-white dark:bg-stone-900 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800 overflow-hidden">
      <div className="p-8 border-b border-stone-100 dark:border-stone-800 flex justify-between items-center bg-stone-50/50 dark:bg-stone-950/50">
        <div>
          <h3 className="text-xl font-black font-headline text-on-surface leading-none">
            Recent Reports
          </h3>
          <p className="text-[10px] text-stone-400 font-black uppercase tracking-widest mt-1">
            Real-time incident feed
          </p>
        </div>
        <button className="text-primary text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-primary/5 px-4 py-2 rounded-xl transition-all">
          View All <span className="material-symbols-outlined text-sm">chevron_right</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50/30 dark:bg-stone-950/30">
              <th className="px-8 py-5 text-[10px] font-black text-stone-400 uppercase tracking-widest font-label">
                ID
              </th>
              <th className="px-8 py-5 text-[10px] font-black text-stone-400 uppercase tracking-widest font-label">
                Location
              </th>
              <th className="px-8 py-5 text-[10px] font-black text-stone-400 uppercase tracking-widest font-label">
                Issue Type
              </th>
              <th className="px-8 py-5 text-[10px] font-black text-stone-400 uppercase tracking-widest font-label">
                Severity
              </th>
              <th className="px-8 py-5 text-[10px] font-black text-stone-400 uppercase tracking-widest font-label">
                Status
              </th>
              <th className="px-8 py-5 text-[10px] font-black text-stone-400 uppercase tracking-widest font-label text-right">
                Reported
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
            {reports.map((report) => (
              <tr
                key={report.id}
                className="hover:bg-stone-50/50 dark:hover:bg-stone-800/20 transition-all cursor-pointer group"
              >
                <td className="px-8 py-6 font-mono text-xs text-stone-400 font-bold group-hover:text-primary transition-colors">
                  {report.id}
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                      location_on
                    </span>
                    <span className="font-black text-sm text-on-surface font-headline tracking-tight whitespace-nowrap">
                      {report.location}
                    </span>
                  </div>
                </td>
                <td className="px-8 py-6 text-sm font-medium text-stone-600 dark:text-stone-400">
                  {report.type}
                </td>
                <td className="px-8 py-6">
                  <span
                    className={`text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-sm ${report.severityStyle}`}
                  >
                    {report.severity}
                  </span>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-2 h-2 rounded-full ${report.statusColor} ${
                        report.status === "In Progress" ? "animate-pulse shadow-[0_0_8px_rgba(251,146,60,0.5)]" : ""
                      }`}
                    ></span>
                    <span className="text-[11px] font-black uppercase tracking-widest text-on-surface opacity-80 font-label">
                      {report.status}
                    </span>
                  </div>
                </td>
                <td className="px-8 py-6 text-xs font-black text-stone-400 uppercase tracking-widest text-right whitespace-nowrap">
                  {report.reported}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default RecentReportsTable;
