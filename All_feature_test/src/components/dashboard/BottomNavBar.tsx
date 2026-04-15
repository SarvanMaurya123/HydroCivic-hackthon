import React from "react";
import Link from "next/link";

interface BottomNavBarProps {
  activePage?: "home" | "report" | "impact" | "profile" | "notifications";
}

const BottomNavBar = ({ activePage }: BottomNavBarProps) => {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-none shadow-[0_-4px_12px_rgba(0,0,0,0.03)] md:hidden">
      <div className="flex justify-between items-center h-16 px-6 max-w-[640px] mx-auto">
        <Link
          className={`flex flex-col items-center transition-colors duration-200 ${
            activePage === "home"
              ? "text-primary"
              : "text-zinc-500 dark:text-zinc-400"
          }`}
          href="/dashboard"
        >
          <span
            className="material-symbols-outlined"
            style={
              activePage === "home" ? { fontVariationSettings: "'FILL' 1" } : {}
            }
          >
            home
          </span>
          <span className="text-[10px] font-medium font-headline uppercase tracking-tighter mt-1">
            Home
          </span>
        </Link>
        <Link
          className={`flex flex-col items-center transition-colors duration-200 ${
            activePage === "report"
              ? "text-primary"
              : "text-zinc-500 dark:text-zinc-400"
          }`}
          href="/report"
        >
          <span
            className="material-symbols-outlined"
            style={
              activePage === "report" ? { fontVariationSettings: "'FILL' 1" } : {}
            }
          >
            add_circle
          </span>
          <span className="text-[10px] font-medium font-headline uppercase tracking-tighter mt-1">
            Report
          </span>
        </Link>
        <Link
          className={`flex flex-col items-center transition-colors duration-200 relative ${
            activePage === "notifications"
              ? "text-primary"
              : "text-zinc-500 dark:text-zinc-400"
          }`}
          href="/notifications"
        >
          <span
            className="material-symbols-outlined"
            style={
              activePage === "notifications"
                ? { fontVariationSettings: "'FILL' 1" }
                : {}
            }
          >
            notifications
          </span>
          <span className="text-[10px] font-medium font-headline uppercase tracking-tighter mt-1">
            Alerts
          </span>
          {activePage === "notifications" && (
            <div className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full ring-2 ring-white"></div>
          )}
        </Link>
        <Link
          className={`flex flex-col items-center transition-colors duration-200 relative ${
            activePage === "impact"
              ? "text-primary"
              : "text-zinc-500 dark:text-zinc-400"
          }`}
          href="/rewards"
        >
          <span
            className="material-symbols-outlined"
            style={
              activePage === "impact"
                ? { fontVariationSettings: "'FILL' 1" }
                : {}
            }
          >
            workspace_premium
          </span>
          <span className="text-[10px] font-medium font-headline uppercase tracking-tighter mt-1">
            Impact
          </span>
        </Link>
        <Link
          className={`flex flex-col items-center transition-colors duration-200 ${
            activePage === "profile"
              ? "text-primary"
              : "text-zinc-500 dark:text-zinc-400"
          }`}
          href="/profile"
        >
          <span
            className="material-symbols-outlined"
            style={
              activePage === "profile"
                ? { fontVariationSettings: "'FILL' 1" }
                : {}
            }
          >
            person
          </span>
          <span className="text-[10px] font-medium font-headline uppercase tracking-tighter mt-1">
            Account
          </span>
        </Link>
      </div>
    </nav>
  );
};

export default BottomNavBar;
