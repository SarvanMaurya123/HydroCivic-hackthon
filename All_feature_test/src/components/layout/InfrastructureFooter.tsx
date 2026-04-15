import React from "react";
import Link from "next/link";

const InfrastructureFooter = () => {
  return (
    <footer className="bg-[#1b1c1c] dark:bg-black w-full text-white overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 px-8 py-16 lg:py-20 max-w-7xl mx-auto font-body text-sm leading-relaxed">
        <div className="space-y-6">
          <div className="text-2xl font-black tracking-tighter font-headline text-primary-container">
            HydroCivic
          </div>
          <p className="text-stone-400 text-xs md:max-w-xs leading-relaxed">
            Leading the transition to intelligent water infrastructure and
            environmental sustainability. Managing the municipal lifeblood with
            technical precision.
          </p>
        </div>
        <div className="space-y-6">
          <h4 className="font-black font-headline uppercase tracking-[0.2em] text-[10px] text-stone-300">
            Resources
          </h4>
          <ul className="space-y-4">
            <li>
              <Link
                className="text-stone-400 hover:text-primary transition-colors text-[11px] font-bold uppercase tracking-widest font-headline"
                href="#"
              >
                Annual Report
              </Link>
            </li>
            <li>
              <Link
                className="text-stone-400 hover:text-primary transition-colors text-[11px] font-bold uppercase tracking-widest font-headline"
                href="#"
              >
                Infrastructure Map
              </Link>
            </li>
            <li>
              <Link
                className="text-stone-400 hover:text-primary transition-colors text-[11px] font-bold uppercase tracking-widest font-headline"
                href="#"
              >
                Public Health Data
              </Link>
            </li>
          </ul>
        </div>
        <div className="space-y-6">
          <h4 className="font-black font-headline uppercase tracking-[0.2em] text-[10px] text-stone-300">
            Legal
          </h4>
          <ul className="space-y-4">
            <li>
              <Link
                className="text-stone-400 hover:text-primary transition-colors text-[11px] font-bold uppercase tracking-widest font-headline"
                href="#"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                className="text-stone-400 hover:text-primary transition-colors text-[11px] font-bold uppercase tracking-widest font-headline"
                href="#"
              >
                Terms of Service
              </Link>
            </li>
            <li>
              <Link
                className="text-stone-400 hover:text-primary transition-colors text-[11px] font-bold uppercase tracking-widest font-headline"
                href="#"
              >
                Accessibility
              </Link>
            </li>
          </ul>
        </div>
        <div className="space-y-6">
          <h4 className="font-black font-headline uppercase tracking-[0.2em] text-[10px] text-stone-300">
            Support
          </h4>
          <ul className="space-y-4">
            <li>
              <Link
                className="text-stone-400 hover:text-primary transition-colors text-[11px] font-bold uppercase tracking-widest font-headline"
                href="#"
              >
                Contact Council
              </Link>
            </li>
            <li>
              <Link
                className="text-stone-400 hover:text-primary transition-colors text-[11px] font-bold uppercase tracking-widest font-headline"
                href="#"
              >
                Report Emergency
              </Link>
            </li>
            <li>
              <Link
                className="text-stone-400 hover:text-primary transition-colors text-[11px] font-bold uppercase tracking-widest font-headline"
                href="#"
              >
                Help Center
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="px-8 py-10 border-t border-white/5 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-stone-500 text-[10px] font-black uppercase tracking-widest font-headline">
        <div className="text-center md:text-left">
          © 2024 HydroCivic Infrastructure & Water Management. All rights
          reserved.
        </div>
        <div className="flex gap-8">
          <span className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-sm text-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              verified
            </span>
            GDPR Compliant
          </span>
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined text-sm text-primary">
              cloud_done
            </span>
            SLA: 99.9%
          </span>
        </div>
      </div>
    </footer>
  );
};

export default InfrastructureFooter;
