"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const AdminSideBar = () => {
  const pathname = usePathname();

  const navLinks = [
    {
      label: "Dashboard",
      icon: "dashboard",
      href: "/admin",
      active: pathname === "/admin",
    },
    {
      label: "Map View",
      icon: "map",
      href: "/admin/map",
      active: pathname === "/admin/map",
    },
    {
      label: "Reports",
      icon: "assignment",
      href: "/admin/reports",
      active: pathname === "/admin/reports",
    },
    {
      label: "Analytics",
      icon: "bar_chart",
      href: "/admin/analytics",
      active: pathname === "/admin/analytics",
    },
    {
      label: "Users",
      icon: "group",
      href: "/admin/users",
      active: pathname === "/admin/users",
    },
    {
      label: "Rewards",
      icon: "card_giftcard",
      href: "/admin/rewards",
      active: pathname === "/admin/rewards",
    },
    {
      label: "Alerts",
      icon: "notifications",
      href: "/admin/alerts",
      active: pathname === "/admin/alerts",
    },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-stone-50 dark:bg-stone-950 border-r border-stone-200 dark:border-stone-800 flex flex-col py-6 pl-4 z-50">
      <div className="mb-10 pl-2">
        <h1 className="text-xl font-black text-green-800 dark:text-green-400 font-headline">
          Civic Admin
        </h1>
        <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-bold font-label">
          Infrastructure Portal
        </p>
      </div>

      <nav className="flex-1 space-y-1 pr-4">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-l-lg transition-all duration-200 ease-in-out font-headline font-semibold text-sm ${
              link.active
                ? "bg-white dark:bg-stone-900 text-green-700 dark:text-green-400 shadow-sm border-l-4 border-green-600"
                : "text-stone-600 dark:text-stone-400 hover:text-green-600 hover:bg-stone-100 dark:hover:bg-stone-800/50"
            }`}
          >
            <span className="material-symbols-outlined text-lg">
              {link.icon}
            </span>
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-auto pr-4 pb-4">
        <button className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-lg transition-all active:scale-95 shadow-md">
          <span className="material-symbols-outlined">add</span>
          <span className="font-headline text-sm">New Report</span>
        </button>

        <div className="mt-8 flex items-center gap-3 px-2 border-t border-stone-200 dark:border-stone-800 pt-6">
          <div className="w-10 h-10 rounded-xl bg-stone-200 dark:bg-stone-800 flex items-center justify-center overflow-hidden ring-2 ring-primary/10">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTU1pI5bnRnfUmtJAuaGeoDnAarMz5LzeVyxNCUQRLwqDo--ZZ2S1bJUNU5-4XlfXwzSVI6uRNcTmhdn9PucluejLuuVwYxg87JFU7b4np-VwhxCykKChzZnZmnH5C1JE2zPWuSQNIqWUR1hC6Z46qMd-M4qJHlw7s2XbcPumnnXijen2OgUQ0zJK4Hu_s__NHFxA78WbcDJPL8iPJGpS0nKVuWkTKjfQWk1-UmDAxJB6yOWxnoyss_j5bI6QGXd7YcepHI3tbn_U"
              alt="Alex River headshot"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black text-on-surface font-headline leading-none">
              Alex River
            </span>
            <span className="text-[9px] text-stone-500 uppercase tracking-widest font-black mt-1">
              System Lead
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default AdminSideBar;
