"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SideNavBarProps {
  persona?: "elena" | "default";
}

const SideNavBar = ({ persona = "default" }: SideNavBarProps) => {
  const pathname = usePathname();
  const isElena = persona === "elena";

  const navLinks = [
    {
      label: "Home",
      icon: "home",
      href: "/",
      active: pathname === "/",
    },
    {
      label: "Dashboard",
      icon: "dashboard",
      href: "/dashboard",
      active: pathname === "/dashboard",
    },
    {
      label: "Report Issue",
      icon: "report",
      href: "/report",
      active: pathname === "/report",
    },
    {
      label: "Rewards",
      icon: "military_tech",
      href: "/rewards",
      active: pathname === "/rewards",
    },
    {
      label: "Notifications",
      icon: "notifications",
      href: "/notifications",
      active: pathname === "/notifications",
    },
    {
      label: "Profile",
      icon: "person",
      href: "/profile",
      active: pathname === "/profile",
    },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full flex flex-col bg-stone-100 dark:bg-stone-900 w-64 z-50 overflow-y-auto hidden lg:flex border-r border-stone-200 dark:border-stone-800">
      <div className="px-8 py-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
            <span
              className="material-symbols-outlined text-white"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              water_drop
            </span>
          </div>
          <div>
            <div className="text-lg font-black text-green-800 dark:text-green-400 font-headline tracking-tighter leading-none">
              HydroCivic
            </div>
            <div className="text-[9px] tracking-[0.2em] text-stone-500 uppercase font-black font-label mt-1">
              Civic Management
            </div>
          </div>
        </div>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        {navLinks.map((link, i) => (
          <Link
            key={i}
            href={link.href}
            className={`flex items-center px-4 py-3 transition-all duration-300 group ${
              link.active
                ? "bg-white dark:bg-stone-800 text-green-700 dark:text-green-400 rounded-l-lg shadow-sm font-semibold"
                : "text-stone-600 dark:text-stone-400 hover:text-green-600 dark:hover:text-green-300 hover:bg-stone-200 dark:hover:bg-stone-800 rounded-lg"
            }`}
          >
            <span
              className={`material-symbols-outlined mr-3 ${
                link.active ? "fill-1" : ""
              }`}
              style={link.active ? { fontVariationSettings: "'FILL' 1" } : {}}
            >
              {link.icon}
            </span>
            <span className="text-[10px] font-black tracking-[0.2em] uppercase font-label">
              {link.label}
            </span>
          </Link>
        ))}
      </nav>
      <div className="px-4 mt-auto space-y-2 pb-6">
        <button className="w-full h-12 bg-primary text-white font-bold rounded-xl flex items-center justify-center gap-2 mb-8 shadow-[0_24px_40px_0_rgba(30,109,30,0.15)] transition-all hover:scale-[1.02] active:scale-95">
          <span className="material-symbols-outlined text-sm">emergency</span>
          <span className="font-headline uppercase tracking-wider text-[11px] font-bold">
            Emergency Report
          </span>
        </button>
        <Link
          className="flex items-center gap-3 py-2 px-4 text-stone-500 hover:text-green-600 transition-all font-headline uppercase tracking-wider text-[11px] font-bold"
          href="#"
        >
          <span className="material-symbols-outlined text-lg">settings</span>
          <span>Settings</span>
        </Link>
        <Link
          className="flex items-center gap-3 py-2 px-4 text-stone-500 hover:text-green-600 transition-all font-headline uppercase tracking-wider text-[11px] font-bold"
          href="#"
        >
          <span className="material-symbols-outlined text-lg">help</span>
          <span>Help</span>
        </Link>
      </div>
    </aside>
  );
};

export default SideNavBar;
