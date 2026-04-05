"use client";

import React, { useState } from "react";

const reportsData = [
  {
    id: "LW-2094-X",
    location: "Main Blvd & 4th St",
    district: "North District",
    type: "Major Pipe Burst",
    icon: "water_damage",
    status: "Pending",
    priority: "Critical",
    date: "Oct 24, 2023 · 09:45 AM",
    severity: "error",
  },
  {
    id: "LW-2095-Y",
    location: "Oak Ridge Estates",
    district: "West Side",
    type: "Low Pressure Alert",
    icon: "opacity",
    status: "Assigned",
    priority: "Medium",
    date: "Oct 24, 2023 · 10:12 AM",
    severity: "primary",
  },
  {
    id: "LW-2096-Z",
    location: "Tech Park Loop",
    district: "Industrial Sector",
    type: "Quality Testing Req.",
    icon: "science",
    status: "In Progress",
    priority: "Low",
    date: "Oct 23, 2023 · 04:30 PM",
    severity: "stone",
  },
  {
    id: "LW-2097-A",
    location: "Harbor View Ave",
    district: "Central Basin",
    type: "Pump Station Failure",
    icon: "bolt",
    status: "Pending",
    priority: "Critical",
    date: "Oct 24, 2023 · 11:05 AM",
    severity: "error",
  },
];

export const ReportDataTable = () => {
  const [selectedReports, setSelectedReports] = useState<string[]>([]);

  const toggleSelect = (id: string) => {
    setSelectedReports((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedReports.length === reportsData.length) {
      setSelectedReports([]);
    } else {
      setSelectedReports(reportsData.map((r) => r.id));
    }
  };

  return (
    <div className="relative">
      <div className="bg-white dark:bg-stone-900 rounded-[32px] overflow-hidden shadow-[0_24px_48px_rgba(27,28,28,0.04)] border border-stone-100 dark:border-stone-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50/50 dark:bg-stone-800/30 border-b border-stone-100 dark:border-stone-800">
                <th className="px-8 py-6">
                  <input
                    type="checkbox"
                    className="w-5 h-5 rounded-lg border-stone-300 text-primary focus:ring-primary/20 cursor-pointer transition-all"
                    checked={selectedReports.length === reportsData.length && reportsData.length > 0}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Location</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Issue Type</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Status</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Priority</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Date Reported</th>
                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {reportsData.map((report) => (
                <tr
                  key={report.id}
                  className={`hover:bg-primary/[0.02] dark:hover:bg-primary/[0.05] transition-all group cursor-pointer ${
                    selectedReports.includes(report.id) ? "bg-primary/[0.03] dark:bg-primary/[0.07]" : ""
                  }`}
                  onClick={() => toggleSelect(report.id)}
                >
                  <td className="px-8 py-6" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      className="w-5 h-5 rounded-lg border-stone-300 text-primary focus:ring-primary/20 cursor-pointer transition-all"
                      checked={selectedReports.includes(report.id)}
                      onChange={() => toggleSelect(report.id)}
                    />
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex flex-col">
                      <span className="font-black text-on-surface font-headline tracking-tighter text-base group-hover:text-primary transition-colors">
                        {report.location}
                      </span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-stone-400 mt-1">{report.district}</span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-stone-500 group-hover:bg-primary group-hover:text-white transition-all">
                        <span
                          className="material-symbols-outlined text-xl"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          {report.icon}
                        </span>
                      </div>
                      <span className="text-sm font-black font-headline tracking-tight text-on-surface">
                        {report.type}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <span
                      className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${
                        report.status === "Pending"
                          ? "bg-error-container text-on-error-container"
                          : report.status === "Assigned"
                          ? "bg-secondary-container text-on-secondary-container"
                          : "bg-surface-container-high text-stone-600 dark:text-stone-300"
                      }`}
                    >
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-2 h-2 rounded-full ring-4 ring-${report.severity}/20 shadow-sm ${
                          report.severity === "error"
                            ? "bg-error"
                            : report.severity === "primary"
                            ? "bg-primary"
                            : "bg-stone-400"
                        }`}
                      ></div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-on-surface">
                        {report.priority}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <p className="text-[10px] font-black uppercase tracking-widest text-stone-400 leading-relaxed">
                      {report.date}
                    </p>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                      <button className="px-5 py-2.5 rounded-xl bg-primary text-white text-[10px] font-black uppercase tracking-widest hover:bg-stone-900 transition-all active:scale-95 shadow-lg shadow-primary/10">
                        {report.status === "Pending" ? "Assign Worker" : "Mark Resolved"}
                      </button>
                      <button className="w-10 h-10 rounded-xl bg-stone-50 dark:bg-stone-800 flex items-center justify-center text-stone-400 hover:text-on-surface transition-all active:rotate-90">
                        <span className="material-symbols-outlined">more_vert</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Multi-District Pagination */}
        <footer className="px-8 py-8 bg-stone-50/50 dark:bg-stone-800/30 flex items-center justify-between border-t border-stone-100 dark:border-stone-800">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">
            Scanning Infrastructure Queue: <span className="text-on-surface">Reports 1-10</span> of <span className="text-on-surface">128</span>
          </span>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-xl hover:bg-stone-200 dark:hover:bg-stone-700 disabled:opacity-20 transition-all flex items-center justify-center" disabled>
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <div className="flex items-center gap-2 px-4 py-1.5 bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 rounded-xl shadow-sm">
               <button className="w-8 h-8 rounded-lg bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20">1</button>
               <button className="w-8 h-8 rounded-lg text-[10px] font-black uppercase tracking-widest text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800">2</button>
               <button className="w-8 h-8 rounded-lg text-[10px] font-black uppercase tracking-widest text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800">3</button>
            </div>
            <button className="w-10 h-10 rounded-xl hover:bg-stone-200 dark:hover:bg-stone-700 transition-all flex items-center justify-center">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </footer>
      </div>

      {/* Floating command unit selection - Sticky at the page level component */}
      <BulkActionBar selectedCount={selectedReports.length} />
    </div>
  );
};

export const BulkActionBar = ({ selectedCount }: { selectedCount: number }) => {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-12 left-1/2 -translate-x-1/2 bg-on-surface text-white px-8 py-5 rounded-[28px] flex items-center gap-10 shadow-[0_32px_64px_rgba(0,0,0,0.3)] z-50 animate-in slide-in-from-bottom-10 fade-in duration-500 border border-white/10 backdrop-blur-2xl">
      <div className="flex items-center gap-4 border-r border-white/10 pr-10">
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/40">
           <span className="text-xs font-black">{selectedCount}</span>
        </div>
        <span className="text-[11px] font-black uppercase tracking-[0.2em] text-stone-300">
          Infrastructure Reports Selected
        </span>
      </div>
      <div className="flex items-center gap-8">
        <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] hover:text-primary transition-all active:scale-95 group">
          <span className="material-symbols-outlined text-lg group-hover:rotate-12 transition-transform">assignment_ind</span>
          Bulk Assign
        </button>
        <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] hover:text-primary transition-all active:scale-95 group">
          <span className="material-symbols-outlined text-lg group-hover:scale-125 transition-transform">check_circle</span>
          Resolve All
        </button>
        <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-error-container hover:text-white transition-all active:scale-95 group">
          <span className="material-symbols-outlined text-lg group-hover:scale-125 transition-transform">delete</span>
          Dismiss
        </button>
      </div>
    </div>
  );
};
