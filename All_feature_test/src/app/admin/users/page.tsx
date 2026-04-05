import React from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import { UserManagementHeader } from "@/components/admin/UserManagementHeader";
import { UserFilterBar } from "@/components/admin/UserFilterBar";
import { UserTable } from "@/components/admin/UserTable";
import { UserStatsGrid } from "@/components/admin/UserStatsGrid";

const AdminUsersPage = () => {
  return (
    <AdminLayout>
      <div className="pt-24 pb-20 px-8 lg:px-12 bg-stone-50 dark:bg-stone-950 min-h-screen">
        {/* Page Context & Top Performer */}
        <UserManagementHeader />

        {/* Global Filtration & Context Tools */}
        <UserFilterBar />

        {/* Citizen Grid: Data Representation */}
        <section className="mb-20">
          <UserTable />
        </section>

        {/* System Intelligence: Aggregate Metrics */}
        <UserStatsGrid />

        {/* Professional Intelligence Footer */}
        <footer className="mt-20 py-10 border-t border-stone-100 dark:border-stone-800 text-center opacity-40">
          <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-black">
            © 2024 HydroCivic Citizen Governance Infrastructure. Powered by Municipal Water Authority.
          </p>
        </footer>
      </div>
    </AdminLayout>
  );
};

export default AdminUsersPage;
