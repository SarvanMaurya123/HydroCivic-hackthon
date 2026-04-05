"use client";

import React from "react";

const WaterUsageChart = () => {
  return (
    <div className="bg-white dark:bg-stone-900 p-8 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800 relative overflow-hidden">
      <div className="mb-10">
        <h3 className="text-lg font-black font-headline text-on-surface leading-none">
          Water Usage
        </h3>
        <p className="text-[10px] text-stone-400 font-black uppercase tracking-widest mt-1">
          System-wide consumption (KL/h)
        </p>
      </div>

      <div className="relative h-48 w-full mt-4 group">
        {/* Simulated Line Chart */}
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 400 200">
          <path
            d="M0,180 Q50,160 100,100 T200,80 T300,120 T400,40"
            fill="none"
            stroke="#1e6d1e"
            strokeLinecap="round"
            strokeWidth="4"
            className="transition-all duration-1000 group-hover:stroke-width-6"
          />
          <path
            d="M0,180 Q50,160 100,100 T200,80 T300,120 T400,40 L400,200 L0,200 Z"
            fill="rgba(30, 109, 30, 0.05)"
          />
        </svg>

        <div className="absolute top-0 right-0 flex flex-col items-end">
          <span className="text-3xl font-black text-primary tracking-tighter">
            8.4M
          </span>
          <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest leading-none">
            Daily Avg
          </span>
        </div>
      </div>

      <div className="mt-8 pt-8 border-t border-stone-100 dark:border-stone-800 flex justify-between items-center">
        <div className="text-center group cursor-pointer">
          <p className="text-[9px] font-black text-stone-400 uppercase tracking-[0.2em] mb-1">
            Peak
          </p>
          <p className="font-black text-on-surface group-hover:text-primary transition-colors">
            12.2M
          </p>
        </div>
        <div className="w-px h-8 bg-stone-100 dark:bg-stone-800"></div>
        <div className="text-center group cursor-pointer">
          <p className="text-[9px] font-black text-stone-400 uppercase tracking-[0.2em] mb-1">
            Low
          </p>
          <p className="font-black text-on-surface group-hover:text-primary transition-colors">
            4.1M
          </p>
        </div>
        <div className="w-px h-8 bg-stone-100 dark:bg-stone-800"></div>
        <div className="text-center group cursor-pointer">
          <p className="text-[9px] font-black text-stone-400 uppercase tracking-[0.2em] mb-1">
            Trend
          </p>
          <p className="font-black text-primary group-hover:scale-105 transition-transform">
            Stable
          </p>
        </div>
      </div>
    </div>
  );
};

export default WaterUsageChart;
