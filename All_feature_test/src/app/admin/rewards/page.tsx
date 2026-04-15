import React from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import { RewardsHeroStats, RewardInventoryGrid } from "@/components/admin/RewardsInventory";
import { RewardRequestsSidebar, DispatchTable } from "@/components/admin/RewardsLogistics";

const AdminRewardsPage = () => {
  return (
    <AdminLayout>
      <div className="pt-24 pb-20 px-8 lg:px-12 bg-stone-50 dark:bg-stone-950 min-h-screen">
        {/* Hero Summary & Statistics */}
        <RewardsHeroStats />

        {/* Global Inventory & Requests Layout */}
        <div className="grid grid-cols-12 gap-10 mb-16 items-start">
          <div className="col-span-12 xl:col-span-8">
            <RewardInventoryGrid />
          </div>
          <div className="col-span-12 xl:col-span-4">
            <RewardRequestsSidebar />
          </div>
        </div>

        {/* Dispatch & Logistics Command Center */}
        <section className="mb-20">
          <DispatchTable />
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

export default AdminRewardsPage;
