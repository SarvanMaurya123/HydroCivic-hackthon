import React from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import { ReportManagementHeader, ReportFilterBar } from "@/components/admin/ReportManagementFilters";
import { ReportDataTable } from "@/components/admin/ReportDataTable";

const AdminReportsPage = () => {
  return (
    <AdminLayout>
      <div className="pt-24 pb-20 px-8 lg:px-12 bg-stone-50 dark:bg-stone-950 min-h-screen">
        {/* Metric Overview Header */}
        <ReportManagementHeader />

        {/* Global Filter Bar */}
        <ReportFilterBar />

        {/* Report Intelligence Grid */}
        <section className="mb-20">
          <ReportDataTable />
        </section>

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

export default AdminReportsPage;
