import React from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import MetricCard from "@/components/dashboard/MetricCard";
import ReportsChart from "@/components/dashboard/ReportsChart";
import RewardCard from "@/components/dashboard/RewardCard";
import BadgeMilestone from "@/components/dashboard/BadgeMilestone";

const DashboardPage = () => {
  return (
    <DashboardLayout>
      <div className="ml-64 pt-24 px-8 pb-12">
        {/* Eligibility Alert */}
        <div className="mb-10 bg-primary/5 dark:bg-stone-900 border-l-4 border-primary p-6 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white">
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                celebration
              </span>
            </div>
            <div>
              <h3 className="font-bold text-lg text-on-surface font-headline leading-tight">
                You are eligible for a reward 🎉
              </h3>
              <p className="text-stone-500 text-sm font-medium">
                Your recent report was verified. Claim your water conservation
                kit today.
              </p>
            </div>
          </div>
          <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:opacity-90 active:scale-95 transition-all text-xs uppercase tracking-widest font-headline">
            Claim Reward
          </button>
        </div>

        {/* KPI Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <MetricCard
            label="Reports Submitted"
            value="142"
            badgeContent="+12%"
            badgeType="success"
            progress={70}
          />
          <MetricCard
            label="Verified Reports"
            value="138"
            badgeContent="98.2%"
            badgeType="success"
            progress={98}
          />
          <MetricCard
            label="Accumulated Points"
            value="12.4k"
            badgeContent="Level 8"
            badgeType="info"
            progress={85}
          />
          <MetricCard
            label="Gifts Claimed"
            value="24"
            badgeContent="2 New"
            badgeType="warning"
            progress={45}
          />
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10 items-stretch">
          {/* Activity Section */}
          <ReportsChart />

          {/* Side Section: Next Reward & Gifts */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-primary text-white p-8 rounded-2xl relative overflow-hidden flex-shrink-0 shadow-xl shadow-primary/10">
              <div className="absolute top-[-10%] right-[-10%] opacity-10">
                <span
                  className="material-symbols-outlined text-[120px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  water_drop
                </span>
              </div>
              <h2 className="text-xl font-extrabold mb-2 relative z-10 font-headline">
                Next Reward
              </h2>
              <p className="text-sm opacity-90 mb-6 relative z-10 font-medium">
                You're only 550 points away from a{" "}
                <span className="font-bold border-b border-white/40">
                  Utility Rebate
                </span>
              </p>
              <div className="space-y-2 relative z-10">
                <div className="flex justify-between text-[11px] font-black uppercase tracking-widest">
                  <span>12,450 / 13,000 pts</span>
                  <span>95%</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden shadow-inner">
                  <div
                    className="h-full bg-white rounded-full transition-all duration-1000"
                    style={{ width: "95%" }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-stone-900 p-8 rounded-2xl flex-grow border border-stone-100 dark:border-stone-800 shadow-sm overflow-hidden">
              <h3 className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-6 font-headline">
                Recent Gifts
              </h3>
              <div className="space-y-8">
                <RewardCard
                  title="Hydro-Elite Insulated Bottle"
                  image="https://lh3.googleusercontent.com/aida-public/AB6AXuDw1GgYyhy-XFjWag6LSJ4yTt16xCS-irigoMatatskkrWOAMjPm8ys0YpG-TcgFmUclmDWhvyInEqtE3IQQKI9uNxgUBfEbn2yvZt5kgpppPbFvGrCH-4HWzWQK-ej0TM9fLksrGshtLWzn3GTC7ctgMJpwyAXmSv_EhGdqLiTc3Pio0MvAQB7yW0MkxoziWc5twpfi9qtUIo1qOTTN1xyhjuxCZPHyhAVrFXI2NkWlktk1gD5eaGW3mw4Hv28aV6jdtimx3T-slk"
                  status="Shipped"
                  date="Oct 12, 2023"
                />
                <RewardCard
                  title="Smart Flow Sensor v2"
                  image="https://lh3.googleusercontent.com/aida-public/AB6AXuC6vbV_ssojNOfoX53tIIGzmWomM9YqKD6xpt2kjMo5HBL_X1D_huCOP_0207nNUwj0BWNgNbZ_12hueXsnrCFnMP3UOlUHsRBpr0MpowdjrSK8GhBKFtPBa01W4Vz3LqFKRxmEP36cF97t6yvHos5qg9Ww4QM2_xYEHT_dAw7y5d5pAZX0w5LdRN8wzOsNyP3eCROoXaXI74Y-zp8aKaYMwwFQ18zW84c9p8mh0dy_hlAb0ICwMpBi9e5jY5mCY05v9lUs7Oy6hQs"
                  status="Pending"
                  date="Oct 05, 2023"
                />
                <RewardCard
                  title="Civic Water Quality Kit"
                  image="https://lh3.googleusercontent.com/aida-public/AB6AXuAZVwB2JyXhgttiglKwkrCYxaF8iHgwNa4aKLjEaczba_LW44sxc28f1Jq7VhkftY4ZQN_pe5BPVEl6bGfSiOHz7KBHvnOeMb6iPHD3CBe2DH7pkPANE7GcZO72MhA-F_87gKWeuOhxVZB4LoUS2Q_WlgOp93Pf-vXKPjnyVMVEGcAXV2QNw9BDF4vGUUV55jLJtNdvDZo0jEKm8DAh86dEU1_XMireDjDro5nXYQh16MME6L5MOGBkYD4zwMJrEks_w3wYrYSurE8"
                  status="Delivered"
                  date="Sep 28, 2023"
                />
              </div>
              <button className="w-full mt-10 py-3 text-[10px] font-black text-primary uppercase tracking-widest border border-primary/20 rounded-xl hover:bg-primary/5 transition-all active:scale-95">
                View All Rewards
              </button>
            </div>
          </div>
        </div>

        {/* Community Impact: Bento Layout */}
        <section className="space-y-6">
          <h2 className="text-2xl font-black font-headline text-on-surface uppercase tracking-tight text-[10px] opacity-40 mb-10">
            Community Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 bg-stone-100 dark:bg-stone-900 rounded-3xl overflow-hidden min-h-[360px] relative group border border-stone-200/50 shadow-sm">
              <img
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlNeIWPPbqm6aDChNvVwgozDvrmMuAWDQpxQkpvWleNA_Dd7GQH8aLDl9vJ_GzG6TMoPPwPvL_GbdS2xCbv12nvn7chs1SUXpWss1cAQQXstLEndLvHaR-BQ_ZA49XenHTMJs6pQDK_X596lLxVYRWXDPLCxSJ22sEUPxW2Z-6QbdVJ8t-8Okv7c6KHc_Dc0Jv_iAgw2dJHmW9U5_20icodfcWE3-w51O4O-Ok_xFLmZqoyQTgZAdNysudmAoCSn0jsxJOIWMWUkk"
                alt="Active Project"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/40 to-transparent p-12 flex flex-col justify-end">
                <span className="bg-primary/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black text-white w-fit mb-6 uppercase tracking-widest">
                  Active Project
                </span>
                <h3 className="text-3xl font-black text-white mb-3 font-headline leading-none">
                  Main St. Leak Fixed
                </h3>
                <p className="text-stone-300 text-sm font-medium max-w-sm leading-relaxed">
                  Your report saved approximately 12,000 gallons of water this
                  week. Engineers have completed the sub-surface reinforcement.
                </p>
              </div>
            </div>
            <BadgeMilestone />
          </div>
        </section>

        {/* Global Impact & Events Section */}
        <div className="grid grid-cols-12 gap-8 mt-10">
          <div className="col-span-12 md:col-span-7 bg-primary text-white p-10 rounded-3xl relative overflow-hidden shadow-xl shadow-primary/20">
            <div className="relative z-10">
              <h3 className="text-3xl font-black font-headline mb-4 leading-tight">
                Your impact has saved
                <br />
                14,200 Gallons this year
              </h3>
              <p className="text-white/80 mb-8 max-w-sm font-medium">
                By reporting leaks early, you've helped the community prevent
                significant water waste in Sector 7.
              </p>
              <button className="bg-white text-primary px-8 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:shadow-xl transition-all active:scale-95 font-headline">
                Download Impact Report
              </button>
            </div>
            <div className="absolute right-[-10%] bottom-[-20%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          </div>

          <div className="col-span-12 md:col-span-5 bg-white dark:bg-stone-900 p-10 rounded-3xl border border-stone-100 dark:border-stone-800 shadow-sm relative overflow-hidden">
            <h3 className="font-bold text-lg mb-8 font-headline text-on-surface">
              Upcoming Civic Events
            </h3>
            <div className="space-y-8">
              <div className="flex gap-4 items-start group cursor-pointer">
                <div className="text-center min-w-[40px] bg-stone-50 dark:bg-stone-800 p-2 rounded-xl transition-colors group-hover:bg-primary/5">
                  <p className="text-[10px] font-black text-primary uppercase font-headline">
                    Oct
                  </p>
                  <p className="text-2xl font-black text-on-surface leading-none">
                    24
                  </p>
                </div>
                <div>
                  <h5 className="font-bold text-sm text-on-surface group-hover:text-primary transition-colors">
                    Water Conservation Townhall
                  </h5>
                  <p className="text-xs text-stone-500 font-medium tracking-tight">
                    Municipal Plaza, 6:00 PM
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start group cursor-pointer">
                <div className="text-center min-w-[40px] bg-stone-50 dark:bg-stone-800 p-2 rounded-xl transition-colors group-hover:bg-primary/5">
                  <p className="text-[10px] font-black text-primary uppercase font-headline">
                    Nov
                  </p>
                  <p className="text-2xl font-black text-on-surface leading-none">
                    02
                  </p>
                </div>
                <div>
                  <h5 className="font-bold text-sm text-on-surface group-hover:text-primary transition-colors">
                    Infrastructure Walkthrough
                  </h5>
                  <p className="text-xs text-stone-500 font-medium tracking-tight">
                    Virtual Meeting, 2:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
