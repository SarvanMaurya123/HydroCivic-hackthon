"use client";

import React from "react";
import Link from "next/link";

const SignupForm = () => {
  return (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Full Name */}
        <div className="space-y-2 text-left">
          <label
            className="block font-label text-[11px] font-black tracking-wider uppercase text-outline ml-1"
            htmlFor="full_name"
          >
            Full Name
          </label>
          <input
            className="w-full bg-surface-container-low border border-outline/20 rounded-xl py-4 px-5 font-body text-on-surface placeholder-outline/40 transition-all focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-bold text-sm"
            id="full_name"
            placeholder="Alexander Thorne"
            type="text"
          />
        </div>
        {/* Email Address */}
        <div className="space-y-2 text-left">
          <label
            className="block font-label text-[11px] font-black tracking-wider uppercase text-outline ml-1"
            htmlFor="email"
          >
            Email Address
          </label>
          <input
            className="w-full bg-surface-container-low border border-outline/20 rounded-xl py-4 px-5 font-body text-on-surface placeholder-outline/40 transition-all focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-bold text-sm"
            id="email"
            placeholder="a.thorne@civic.gov"
            type="email"
          />
        </div>
        {/* Phone Number */}
        <div className="space-y-2 text-left">
          <label
            className="block font-label text-[11px] font-black tracking-wider uppercase text-outline ml-1"
            htmlFor="phone"
          >
            Phone Number
          </label>
          <input
            className="w-full bg-surface-container-low border border-outline/20 rounded-xl py-4 px-5 font-body text-on-surface placeholder-outline/40 transition-all focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-bold text-sm"
            id="phone"
            placeholder="+1 (555) 000-0000"
            type="tel"
          />
        </div>
        {/* Password */}
        <div className="space-y-2 text-left">
          <label
            className="block font-label text-[11px] font-black tracking-wider uppercase text-outline ml-1"
            htmlFor="password"
          >
            Secure Password
          </label>
          <input
            className="w-full bg-surface-container-low border border-outline/20 rounded-xl py-4 px-5 font-body text-on-surface placeholder-outline/40 transition-all focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-bold text-sm"
            id="password"
            placeholder="••••••••••••"
            type="password"
          />
        </div>
      </div>

      {/* Terms & Conditions */}
      <div className="flex items-start gap-4 py-2 text-left">
        <input
          className="mt-1 h-5 w-5 rounded border-outline/30 text-primary-container focus:ring-primary-container/20 cursor-pointer shadow-sm"
          id="terms"
          name="terms"
          type="checkbox"
        />
        <label
          className="text-xs leading-relaxed text-on-surface-variant font-body cursor-pointer font-medium"
          htmlFor="terms"
        >
          I agree to the{" "}
          <Link
            className="text-primary font-black hover:underline transition-all"
            href="#"
          >
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link
            className="text-primary font-black hover:underline transition-all"
            href="#"
          >
            Privacy Policy
          </Link>{" "}
          regarding municipal data usage and citizen reporting protocols.
        </label>
      </div>

      {/* CTA Section */}
      <div className="pt-4 flex flex-col gap-6">
        <button
          className="w-full py-5 bg-primary text-white font-headline font-black text-xs uppercase tracking-[0.2em] rounded-xl transition-all active:scale-[0.98] shadow-xl shadow-primary/20 hover:opacity-95"
          type="submit"
        >
          Create Portal Account
        </button>
        <div className="text-sm font-body text-on-surface-variant text-center font-medium">
          Already have an account?
          <Link
            className="text-primary font-black hover:underline transition-colors ml-2"
            href="#"
          >
            Log in here
          </Link>
        </div>
      </div>
    </form>
  );
};

export default SignupForm;
