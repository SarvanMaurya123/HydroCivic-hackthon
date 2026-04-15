import React from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import AdminMetricCard from "@/components/admin/AdminMetricCard";
import LeakTrendsChart from "@/components/admin/LeakTrendsChart";
import WaterUsageChart from "@/components/admin/WaterUsageChart";
import RecentReportsTable from "@/components/admin/RecentReportsTable";
import PendingRewards from "@/components/admin/PendingRewards";

const AdminDashboardPage = () => {
  return (
    <AdminLayout>
      <div className="p-8 lg:p-12">
        {/* Header Area */}
        {/* ... (no changes to header) ... */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h2 className="text-5xl font-black tracking-tighter font-headline text-on-surface leading-none">
              Water Supply Overview
            </h2>
            <p className="text-stone-500 mt-4 font-medium text-lg">
              Real-time infrastructure monitoring and response portal
            </p>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <div className="flex items-center gap-3 px-6 py-3 bg-white dark:bg-stone-900 rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm flex-grow md:flex-grow-0">
              <span className="material-symbols-outlined text-stone-400 text-sm">
                calendar_today
              </span>
              <span className="text-[10px] font-black font-headline uppercase tracking-widest text-stone-600 dark:text-stone-400">
                Oct 24, 2023 - Oct 31, 2023
              </span>
            </div>
            <button className="p-3 bg-white dark:bg-stone-900 rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm hover:bg-stone-50 dark:hover:bg-stone-800 transition-all active:scale-95 group">
              <span className="material-symbols-outlined text-stone-500 group-hover:text-primary transition-colors">
                download
              </span>
            </button>
          </div>
        </header>

        {/* KPI Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <AdminMetricCard
            label="Total Reports"
            value="1,284"
            badge="+12%"
            badgeType="success"
            icon="description"
            borderColor="border-primary-container"
          />
          <AdminMetricCard
            label="Active Issues"
            value="42"
            badge="High Alert"
            badgeType="error"
            icon="warning"
            borderColor="border-error"
          />
          <AdminMetricCard
            label="Resolved Issues"
            value="1,120"
            badge="88% Rate"
            badgeType="info"
            icon="check_circle"
            borderColor="border-primary"
          />
          <AdminMetricCard
            label="High Priority Zones"
            value="06"
            badge="Sector 4"
            badgeType="neutral"
            icon="location_on"
            borderColor="border-on-surface"
          />
        </section>

        {/* Charts Section (Asymmetric) */}
        <section className="grid grid-cols-12 gap-8 mb-12 items-stretch">
          <div className="col-span-12 lg:col-span-7 flex">
            <div className="w-full">
              <LeakTrendsChart />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5 flex">
            <div className="w-full">
              <WaterUsageChart />
            </div>
          </div>
        </section>

        {/* Pending Reward Requests */}
        <PendingRewards />

        {/* Recent Reports List */}
        <RecentReportsTable />
      </div>
    </AdminLayout>
  );
};

export default AdminDashboardPage;
