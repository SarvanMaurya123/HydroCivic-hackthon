import React from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ImpactMetrics from "@/components/rewards/ImpactMetrics";
import ImpactHighlight from "@/components/rewards/ImpactHighlight";
import BadgeSection from "@/components/rewards/BadgeSection";

const RewardsPage = () => {
  return (
    <DashboardLayout>
      <div className="ml-64 pt-24 px-8 pb-12 max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-black tracking-tight text-on-surface mb-2 font-headline uppercase">
            Rewards & Impact
          </h2>
          <p className="text-stone-500 max-w-2xl font-medium">
            Your contribution matters. Every verified report helps us maintain a
            cleaner, more sustainable water infrastructure for the entire
            community.
          </p>
        </div>

        {/* Dashboard Stats: Bento Grid Layout */}
        <ImpactMetrics />

        {/* Impact Section & Badges Grid */}
        <div className="grid grid-cols-12 gap-10 items-start">
          {/* Left Column: Impact */}
          <div className="col-span-12 lg:col-span-7">
            <ImpactHighlight />
          </div>

          {/* Right Column: Badges */}
          <div className="col-span-12 lg:col-span-5">
            <BadgeSection />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default RewardsPage;
