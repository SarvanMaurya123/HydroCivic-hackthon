"use client";

import React from "react";

const citizens = [
  {
    name: "Elena Rodriguez",
    role: "Elite Contributor",
    location: "Central District",
    reports: 142,
    accuracy: 98,
    points: "12,450 pts",
    lastSeen: "2 hours ago",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBd_lXAid3x5mbd0sraoV4I5H3QtUT8XmhA87bGptoysc_be_peRgInKxiEhGUChwjtVS7MM7aBOY_vu0Gn8Mjkhw_zQQ9U-qWASpFZj__X7BtrMSzRZlGMi2gQFyxENDYIHDH-Cva7UJb1rJSuCXHv-1I792AYQ28sNkzdUE6xaMMmp97c_L1GULaEA75uV1azHivekn-V6r9_bq-MBSqciPWRqXjtEGrLJen-RbPOemPoHplpMrni5wDRElQa5kjxmQCRWJV1RFk",
    accuracyColor: "bg-primary",
  },
  {
    name: "James Chen",
    role: "Gold Contributor",
    location: "North Industrial",
    reports: 89,
    accuracy: 92,
    points: "8,100 pts",
    lastSeen: "1 day ago",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpe2jMistQnJJeNnFgoNVjLiHop-tpBaNPG8gjnkr2LE-GTZRgfw2GUXolDLm2uN3w0Z-xtIaKGbSW9C0Gr4_rmcs5DfyHfVtPKsZSscc-R0GadSieVlfRnpEWkH1OotmecxevAMwCo0qK0QoT_c_RjZPIEQHSVquUZTMTtOgekA8z1x_hmr9RJpaXIrBfhpPW0v0gUPR1zf_DAzA22A3l4v3UdPjMi-LXKqe8Re05Ux6vYHYtIYO9zAl6T_wDkLB_slBzcZ5cB_E",
    accuracyColor: "bg-primary",
  },
  {
    name: "Marcus Weber",
    role: "Silver Contributor",
    location: "West Highlands",
    reports: 56,
    accuracy: 78,
    points: "4,250 pts",
    lastSeen: "3 hours ago",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBpDlByMG3yDNtd1dEv4ohdRsVtopHlBEulYMZP0mYQh70bB7DFY6UxTQCtU0m9VNv46Du0U7IRFg9xwpNtXiJfpPOwU2LHZPBdMw0DPutZinuFXgzzBJeYCrHqhPA5WRHn0a9VYeVjUngN9FbORZwA3LRObR0eIOMi3QBDV903vvWvUsP6N15tKufZaFqPOOsDS0R_DTPbgQ8Ld9GyboWgE1-j-ipaFdWMGAAXUgOuGxX7xPyYunbhoRq4E5uADwDb6TgTOoXZJOY",
    accuracyColor: "bg-orange-400",
  },
  {
    name: "Aaliyah King",
    role: "Elite Contributor",
    location: "South Coastal",
    reports: 112,
    accuracy: 95,
    points: "10,800 pts",
    lastSeen: "Just now",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9B_cvJGQVIShRTqBZFN5Ldr0f6B_eEuCQeLBSeEWH-FhdlvheyYheorWS6dkvgG60KBd_mYDy-hZ8ULq8OHylSqWO8DUzDO33qRzo1Z7HJHjcTAxBup1gd7iyTAtPIUB91dIqRa2yB8N6Ldq5B8hPb9BcKmcINT8r7BRtZ10FUiWV3NZBVfimZ7D7CE77xqkwAW0IqtRi7tJx3jr8D1VCcythuSjRhx-wVPEs68AvR9x1OuToUbtheREMzXJLh1OQv5YhjR48HDs",
    accuracyColor: "bg-primary",
  },
];

export const UserTable = () => {
  return (
    <div className="bg-white dark:bg-stone-900 rounded-[32px] overflow-hidden shadow-[0_24px_48px_rgba(27,28,28,0.04)] border border-stone-100 dark:border-stone-800">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50/50 dark:bg-stone-800/30 border-b border-stone-100 dark:border-stone-800">
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Citizen Profile</th>
              <th className="px-6 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">District</th>
              <th className="px-6 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Reports</th>
              <th className="px-6 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Accuracy</th>
              <th className="px-6 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Governance Pts</th>
              <th className="px-6 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Recent</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
            {citizens.map((citizen, i) => (
              <tr key={i} className="group hover:bg-primary/[0.02] dark:hover:bg-primary/[0.05] transition-all cursor-pointer">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl overflow-hidden border border-stone-100 dark:border-stone-800 shadow-sm transition-transform group-hover:scale-110">
                      <img src={citizen.avatar} className="w-full h-full object-cover" alt={citizen.name} />
                    </div>
                    <div>
                      <div className="text-sm font-black font-headline text-on-surface leading-none group-hover:text-primary transition-colors">{citizen.name}</div>
                      <div className="text-[10px] font-black text-stone-400 mt-1 uppercase tracking-widest">{citizen.role}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-6 font-headline font-bold text-sm text-stone-600 dark:text-stone-400">{citizen.location}</td>
                <td className="px-6 py-6 font-headline font-extrabold text-lg text-on-surface">{citizen.reports}</td>
                <td className="px-6 py-6">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-1.5 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden shadow-inner">
                      <div className={`h-full ${citizen.accuracyColor} transition-all duration-1000`} style={{ width: `${citizen.accuracy}%` }}></div>
                    </div>
                    <span className="text-xs font-black text-on-surface">{citizen.accuracy}%</span>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <span className="px-3 py-1.5 rounded-xl bg-secondary-container text-on-secondary-container text-[10px] font-black tracking-widest shadow-sm">
                    {citizen.points}
                  </span>
                </td>
                <td className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-stone-400">{citizen.lastSeen}</td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                    <button className="px-5 py-2.5 bg-stone-100 dark:bg-stone-800 text-on-surface-variant hover:bg-stone-200 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95">Recognize</button>
                    {citizen.accuracy >= 90 ? (
                      <button className="px-5 py-2.5 bg-primary text-white hover:bg-stone-900 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-primary/10">Approve Reward</button>
                    ) : (
                      <button className="px-5 py-2.5 bg-stone-50 dark:bg-stone-800 text-stone-400 rounded-xl text-[10px] font-black uppercase tracking-widest cursor-not-allowed" disabled>Ineligible</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modern Table Footer Pagination */}
      <footer className="px-8 py-8 bg-stone-50/50 dark:bg-stone-800/30 flex items-center justify-between border-t border-stone-100 dark:border-stone-800">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">
           Scanning Citizen Grid: <span className="text-on-surface">1 - 4</span> of <span className="text-on-surface">1,240</span> Contributors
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
  );
};
