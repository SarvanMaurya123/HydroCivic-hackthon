"use client";

import React from "react";
import Link from "next/link";

const LoginForm = () => {
  return (
    <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
      <div className="space-y-6">
        {/* Email Address Field */}
        <div className="space-y-3 text-left">
          <label
            className="block text-[11px] font-black uppercase tracking-[0.2em] text-outline ml-1 font-headline"
            htmlFor="email"
          >
            Email Address
          </label>
          <input
            className="w-full bg-surface-container-low border-0 border-b-2 border-outline/20 focus:border-primary focus:bg-surface-container-lowest focus:ring-0 transition-all px-1 py-4 text-on-surface placeholder:text-outline/40 font-bold text-sm font-body outline-none"
            id="email"
            name="email"
            placeholder="name@civicwater.com"
            type="email"
          />
        </div>
        {/* Secure Password Field */}
        <div className="space-y-3 text-left">
          <div className="flex justify-between items-center">
            <label
              className="block text-[11px] font-black uppercase tracking-[0.2em] text-outline ml-1 font-headline"
              htmlFor="password"
            >
              Secure Password
            </label>
            <Link
              className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline font-headline"
              href="#"
            >
              Forgot Password?
            </Link>
          </div>
          <input
            className="w-full bg-surface-container-low border-0 border-b-2 border-outline/20 focus:border-primary focus:bg-surface-container-lowest focus:ring-0 transition-all px-1 py-4 text-on-surface placeholder:text-outline/40 font-bold text-sm font-body outline-none"
            id="password"
            name="password"
            placeholder="••••••••"
            type="password"
          />
        </div>
      </div>

      {/* Primary Login Button */}
      <button
        className="w-full h-16 bg-primary text-white font-black text-xs uppercase tracking-[0.3em] rounded-xl flex items-center justify-center gap-3 hover:opacity-95 active:scale-[0.98] transition-all shadow-xl shadow-primary/20 font-headline"
        type="submit"
      >
        <span>Login</span>
        <span className="material-symbols-outlined text-lg">arrow_forward</span>
      </button>

      {/* Footer Link */}
      <div className="text-center pt-2">
        <p className="text-xs font-bold font-body text-on-surface-variant flex items-center justify-center gap-2">
          Don't have an account?
          <Link
            className="text-primary font-black uppercase tracking-widest text-[10px] hover:underline font-headline"
            href="/signup"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </form>
  );
};

export default LoginForm;
