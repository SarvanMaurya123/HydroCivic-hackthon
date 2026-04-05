import React from "react";

const AuthFooter = () => {
  return (
    <footer className="bg-inverse-surface dark:bg-black w-full mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 py-16 max-w-7xl mx-auto font-body text-sm leading-relaxed">
        <div className="space-y-4">
          <div className="text-lg font-bold text-white font-headline">
            HydroCivic
          </div>
          <p className="text-stone-400">
            Leading the transition to intelligent water infrastructure and
            environmental sustainability.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="text-white font-bold font-headline uppercase tracking-widest text-xs">
            Resources
          </h4>
          <ul className="space-y-2">
            <li>
              <a
                className="text-stone-400 hover:text-primary-container transition-colors"
                href="#"
              >
                Annual Report
              </a>
            </li>
            <li>
              <a
                className="text-stone-400 hover:text-primary-container transition-colors"
                href="#"
              >
                Infrastructure Map
              </a>
            </li>
            <li>
              <a
                className="text-stone-400 hover:text-primary-container transition-colors"
                href="#"
              >
                Public Health Data
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="text-white font-bold font-headline uppercase tracking-widest text-xs">
            Legal
          </h4>
          <ul className="space-y-2">
            <li>
              <a
                className="text-stone-400 hover:text-primary-container transition-colors"
                href="#"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                className="text-stone-400 hover:text-primary-container transition-colors"
                href="#"
              >
                Terms of Service
              </a>
            </li>
            <li>
              <a
                className="text-stone-400 hover:text-primary-container transition-colors"
                href="#"
              >
                Accessibility
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="text-white font-bold font-headline uppercase tracking-widest text-xs">
            Support
          </h4>
          <ul className="space-y-2">
            <li>
              <a
                className="text-stone-400 hover:text-primary-container transition-colors"
                href="#"
              >
                Contact Council
              </a>
            </li>
            <li>
              <a
                className="text-stone-400 hover:text-primary-container transition-colors"
                href="#"
              >
                Report Emergency
              </a>
            </li>
            <li>
              <a
                className="text-stone-400 hover:text-primary-container transition-colors"
                href="#"
              >
                Help Center
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="px-8 py-6 border-t border-white/5 max-w-7xl mx-auto text-stone-500 text-xs text-center md:text-left">
        © 2024 HydroCivic Infrastructure & Water Management. All rights reserved.
      </div>
    </footer>
  );
};

export default AuthFooter;
