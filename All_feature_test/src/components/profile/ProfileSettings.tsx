"use client";

import React from "react";

const ProfileSettings = () => {
  return (
    <section className="bg-surface-container-lowest rounded-3xl shadow-2xl shadow-surface-dim/20 border border-outline-variant/10 overflow-hidden">
      <div className="p-6 border-b border-surface-container flex items-center justify-between cursor-pointer hover:bg-surface-container-low transition-colors group">
        <div className="flex items-center space-x-4">
          <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">
            person
          </span>
          <span className="text-[11px] font-black uppercase tracking-widest text-on-surface font-headline">
            Personal Information
          </span>
        </div>
        <span className="material-symbols-outlined text-outline/30 group-hover:translate-x-1 transition-transform">
          chevron_right
        </span>
      </div>
      <div className="p-6 border-b border-surface-container flex items-center justify-between cursor-pointer hover:bg-surface-container-low transition-colors group">
        <div className="flex items-center space-x-4">
          <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">
            notifications
          </span>
          <span className="text-[11px] font-black uppercase tracking-widest text-on-surface font-headline">
            Notification Preferences
          </span>
        </div>
        <span className="material-symbols-outlined text-outline/30 group-hover:translate-x-1 transition-transform">
          chevron_right
        </span>
      </div>
      <div className="p-6 flex items-center justify-between cursor-pointer hover:bg-error/5 transition-colors group">
        <div className="flex items-center space-x-4 text-error">
          <span className="material-symbols-outlined">logout</span>
          <span className="text-[11px] font-black uppercase tracking-widest font-headline">
            Sign Out
          </span>
        </div>
      </div>
    </section>
  );
};

export default ProfileSettings;
