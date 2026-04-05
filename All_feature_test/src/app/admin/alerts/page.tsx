import React from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import { AlertsHeader, AlertFilterSection } from "@/components/admin/AlertsHeader";
import { AlertFeedList } from "@/components/admin/AlertFeedList";
import { AlertIntelligenceSidebar, AlertFAB } from "@/components/admin/AlertIntelligenceSidebar";

const AdminAlertsPage = () => {
  return (
    <AdminLayout>
      <div className="pt-24 pb-20 px-8 lg:px-12 bg-stone-50 dark:bg-stone-950 min-h-screen relative">
        {/* Alerts Feed Global Header */}
        <AlertsHeader />

        {/* Dynamic Alert Matrix Filters */}
        <AlertFilterSection />

        {/* Main Feed + Intelligence Sidebar Layout */}
        <div className="grid grid-cols-12 gap-10 items-start">
          <div className="col-span-12 lg:col-span-8">
             <AlertFeedList />
          </div>
          <div className="col-span-12 lg:col-span-4 sticky top-24">
             <AlertIntelligenceSidebar />
          </div>
        </div>

        {/* Manual Incident Broadcast Entry */}
        <AlertFAB />

        {/* System Intelligence Footer */}
        <footer className="mt-20 py-10 border-t border-stone-100 dark:border-stone-800 text-center opacity-40">
          <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-black">
            © 2026 HydroCivic Global Infrastructure. Powered by Municipal Water Authority.
          </p>
        </footer>
      </div>
    </AdminLayout>
  );
};

export default AdminAlertsPage;
