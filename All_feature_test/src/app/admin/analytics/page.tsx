import React from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import AnalyticsKPI from "@/components/admin/AnalyticsKPI";
import ProblemClusterMap from "@/components/admin/ProblemClusterMap";
import AffectedZoneRanking from "@/components/admin/AffectedZoneRanking";
import ResourceAllocationChart from "@/components/admin/ResourceAllocationChart";

const AdminAnalyticsPage = () => {
  return (
    <AdminLayout>
      <div className="pt-24 pb-12 px-8 lg:px-12">
        {/* Analytics Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h2 className="text-5xl font-black tracking-tighter font-headline text-on-surface leading-none uppercase">
              Analytics & Insights
            </h2>
            <p className="text-stone-500 mt-4 font-medium text-lg max-w-2xl">
              Deep-dive infrastructure intelligence and municipal performance monitoring.
            </p>
          </div>
          <div className="flex bg-stone-100 dark:bg-stone-800 p-1.5 rounded-2xl shadow-inner">
            <button className="px-8 py-3 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-xl shadow-lg text-[10px] font-black uppercase tracking-widest transition-all">
              Overview
            </button>
            <button className="px-8 py-3 text-stone-400 text-[10px] font-black uppercase tracking-widest hover:text-primary transition-colors">
              Impact
            </button>
          </div>
        </header>

        {/* Global Portfolio State: Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <AnalyticsKPI
            label="Avg Resolution Time"
            value="4.2"
            unit="hrs"
            trend="-12% vs last month"
            trendType="positive"
            icon="schedule"
            accentColor="border-primary"
          />
          <AnalyticsKPI
            label="Verification Rate"
            value="98.2"
            unit="%"
            trend="+5.4% YoY"
            trendType="positive"
            icon="verified"
            accentColor="border-primary-container"
          />
          <AnalyticsKPI
            label="Total Gallons Saved"
            value="1.2"
            unit="M"
            trend="Record High"
            trendType="record"
            icon="water_drop"
            accentColor="border-secondary"
          />
        </section>

        {/* Geospatial & Ranking Section */}
        <div className="grid grid-cols-12 gap-10 mb-12 items-stretch">
          <div className="col-span-12 lg:col-span-8">
            <ProblemClusterMap />
          </div>
          <div className="col-span-12 lg:col-span-4">
            <AffectedZoneRanking />
          </div>
        </div>

        {/* Resource Allocation Trends */}
        <section className="mb-12">
          <ResourceAllocationChart />
        </section>

        {/* System Footer */}
        <footer className="mt-20 py-10 border-t border-stone-100 dark:border-stone-800 text-center opacity-40">
          <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-black">
            © 2026 HydroCivic Infrastructure Intelligence. Powered by Global Water Authority.
          </p>
        </footer>

        {/* Emergency FAB */}
        <button className="fixed bottom-10 right-10 bg-primary text-white w-16 h-16 rounded-full shadow-[0_24px_48px_rgba(30,109,30,0.3)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all focus:ring-4 focus:ring-primary/20 z-50 group">
          <span className="material-symbols-outlined text-3xl group-hover:rotate-12 transition-transform">
            add_alert
          </span>
        </button>
      </div>
    </AdminLayout>
  );
};

export default AdminAnalyticsPage;
