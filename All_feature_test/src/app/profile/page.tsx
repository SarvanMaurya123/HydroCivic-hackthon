import React from "react";
import ProfileHero from "@/components/profile/ProfileHero";
import ProfileStatusCard from "@/components/profile/ProfileStatusCard";
import ProfileStats from "@/components/profile/ProfileStats";
import ProfileActivityList from "@/components/profile/ProfileActivityList";
import ProfileSettings from "@/components/profile/ProfileSettings";
import ProfileBanner from "@/components/profile/ProfileBanner";
import ImpactOverview from "@/components/profile/ImpactOverview";
import AchievementSidebar from "@/components/profile/AchievementSidebar";
import SideNavBar from "@/components/layout/SideNavBar";
import DashboardTopBar from "@/components/layout/DashboardTopBar";
import BottomNavBar from "@/components/dashboard/BottomNavBar";
import Link from "next/link";

const ProfilePage = () => {
  return (
    <div className="bg-surface font-body text-on-surface min-h-screen">
      {/* MOBILE/TABLET VIEW (< 1024px) */}
      <div className="lg:hidden flex flex-col items-center">
        <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-outline-variant/10 transition-all duration-300">
          <div className="flex justify-between items-center h-16 px-6 max-w-[640px] mx-auto w-full">
            <Link
              href="/"
              className="text-xl font-black tracking-tighter text-on-surface font-headline uppercase leading-none"
            >
              HydroCivic
            </Link>
            <div className="flex items-center space-x-3">
              <span className="material-symbols-outlined text-outline text-xl cursor-pointer hover:text-primary transition-colors">
                notifications
              </span>
              <div className="w-8 h-8 rounded-xl overflow-hidden border border-outline-variant/20 shadow-sm">
                <img
                  alt="User"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC71Qav919dAr7hyddgaVsyDBQiZQaoIkNrgb_ZEHybuQqYtuvK1kNklzxXok9hPIAZgRK5Q2dY0NO5ctcxs9ro0m79tLKfn5ImgJD4v6dV6IWjC4mKr35KXI2oufWuQW3_hAwdSI3xOvZcF-v7xJe_EQqm1NP7qm3vpkzc1J92ahF8rruG1iiQ14Z3eOuXy6I9lCZHHfOuU4Hhty53PaRX6IGZG0a73BCIC1_iPp3gnsDrwF0VlN3K1pyyq1Q_MPCCaR-G5tnr09o"
                />
              </div>
            </div>
          </div>
        </nav>
        <main className="pt-28 pb-32 max-w-[640px] mx-auto px-6 w-full space-y-10 animate-in fade-in duration-700 slide-in-from-bottom-4">
          <ProfileHero />
          <ProfileStatusCard />
          <ProfileStats />
          <ProfileActivityList />
          <ProfileSettings />
        </main>
        <BottomNavBar activePage="profile" />
      </div>

      {/* DASHBOARD VIEW (>= 1024px) */}
      <div className="hidden lg:block">
        <SideNavBar persona="elena" />
        <div className="lg:pl-64 flex flex-col min-h-screen">
          <DashboardTopBar persona="elena" />
          <main className="p-12 space-y-12 animate-in fade-in duration-1000">
            <div className="max-w-[1400px] mx-auto">
              <div className="grid grid-cols-12 gap-10">
                {/* PRIMARY CONTENT (8) */}
                <div className="col-span-8 space-y-10">
                  <ProfileBanner />
                  <ImpactOverview />
                </div>
                {/* SECONDARY CONTENT (4) */}
                <div className="col-span-4">
                  <AchievementSidebar />
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
