import React from "react";

export const ReportManagementHeader = () => {
  return (
    <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
      <div>
        <h2 className="text-5xl font-black font-headline text-on-surface tracking-tighter leading-none mb-4 uppercase">
          Report Management
        </h2>
        <p className="text-stone-500 font-medium text-lg max-w-2xl">
          Real-time water supply infrastructure monitoring and multi-district resolution queue.
        </p>
      </div>
      <div className="flex items-center gap-6">
        <div className="bg-stone-50 dark:bg-stone-900 border border-stone-100 dark:border-stone-800 px-6 py-4 rounded-3xl flex flex-col shadow-sm transition-all hover:shadow-md">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-1">Total Active</span>
          <span className="text-3xl font-black font-headline text-primary tracking-tighter">128 Reports</span>
        </div>
        <div className="bg-error/5 dark:bg-error/10 border border-error/10 px-6 py-4 rounded-3xl flex flex-col shadow-sm transition-all hover:shadow-md">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-1">Critical Priority</span>
          <span className="text-3xl font-black font-headline text-error tracking-tighter">12 Issues</span>
        </div>
      </div>
    </header>
  );
};

export const ReportFilterBar = () => {
  return (
    <section className="mb-10 flex flex-wrap items-center gap-6">
      <div className="flex-1 min-w-[350px]">
        <div className="relative group">
          <span className="absolute left-5 top-1/2 -translate-y-1/2 material-symbols-outlined text-stone-400 group-focus-within:text-primary transition-colors" data-icon="search">search</span>
          <input
            className="w-full pl-14 pr-6 py-4 bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all font-medium text-sm shadow-sm"
            placeholder="Search by Ticket ID, Location, or Issue Type..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mr-2">Quick Filters:</span>
        <select className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl text-xs font-black uppercase tracking-widest px-6 py-3 focus:ring-4 focus:ring-primary/10 transition-all cursor-pointer">
          <option>All Districts</option>
          <option>Zone 4: Northwest</option>
          <option>Zone 7: Harbor</option>
          <option>Zone 1: Industrial</option>
        </select>
        <select className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl text-xs font-black uppercase tracking-widest px-6 py-3 focus:ring-4 focus:ring-primary/10 transition-all cursor-pointer">
          <option>All Statuses</option>
          <option>Pending Triage</option>
          <option>Assigned Team</option>
          <option>In Progress</option>
          <option>Verified Resolved</option>
        </select>
        <button className="flex items-center justify-center w-12 h-12 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-100 dark:border-stone-800 text-stone-500 hover:text-primary hover:bg-white transition-all shadow-sm active:scale-90">
          <span className="material-symbols-outlined" data-icon="filter_list">filter_list</span>
        </button>
      </div>
    </section>
  );
};
