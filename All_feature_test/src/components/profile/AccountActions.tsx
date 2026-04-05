"use client";

import React from "react";

const AccountActions = () => {
  return (
    <section className="max-w-2xl">
      <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-outline mb-8 font-headline">
        Account Management
      </h3>
      <div className="space-y-4">
        {/* Edit Profile */}
        <button className="w-full group flex items-center justify-between p-6 bg-surface-container-low rounded-2xl hover:bg-surface-container transition-all duration-300 border border-transparent hover:border-outline-variant/30">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-xl bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm group-hover:scale-105 transition-transform duration-300 font-variation-settings-filled">
              <span className="material-symbols-outlined text-2xl">
                person_edit
              </span>
            </div>
            <div className="text-left">
              <p className="font-black text-on-surface uppercase tracking-tight font-headline leading-none mb-1">
                Edit Profile
              </p>
              <p className="text-xs text-on-surface-variant font-medium">
                Update your details and preferences
              </p>
            </div>
          </div>
          <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform opacity-30">
            chevron_right
          </span>
        </button>
        {/* Help & Support */}
        <button className="w-full group flex items-center justify-between p-6 bg-surface-container-low rounded-2xl hover:bg-surface-container transition-all duration-300 border border-transparent hover:border-outline-variant/30">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-xl bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm group-hover:scale-105 transition-transform duration-300">
              <span className="material-symbols-outlined text-2xl">
                support_agent
              </span>
            </div>
            <div className="text-left">
              <p className="font-black text-on-surface uppercase tracking-tight font-headline leading-none mb-1">
                Help Support
              </p>
              <p className="text-xs text-on-surface-variant font-medium">
                Get assistance with system tools
              </p>
            </div>
          </div>
          <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform opacity-30">
            chevron_right
          </span>
        </button>
        {/* Logout */}
        <button className="w-full group flex items-center justify-between p-6 bg-error/5 rounded-2xl hover:bg-error/10 transition-all duration-300 border border-transparent hover:border-error/20">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center text-error shadow-sm group-hover:scale-105 transition-transform duration-300">
              <span className="material-symbols-outlined text-2xl">logout</span>
            </div>
            <div className="text-left">
              <p className="font-black text-error uppercase tracking-tight font-headline leading-none mb-1">
                Logout
              </p>
              <p className="text-xs text-error/60 font-medium font-body leading-none">
                Securely sign out of your session
              </p>
            </div>
          </div>
          <span className="material-symbols-outlined text-error opacity-30">
            arrow_forward
          </span>
        </button>
      </div>
    </section>
  );
};

export default AccountActions;
