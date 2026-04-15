import React from "react";

const AuthHeader = () => {
  return (
    <header className="w-full bg-background dark:bg-stone-950 py-6 px-8 flex justify-between items-center max-w-7xl mx-auto">
      <div className="text-2xl font-black tracking-tighter text-primary dark:text-primary-container font-headline">
        HydroCivic
      </div>
      <div className="hidden md:flex gap-8 items-center">
        <a
          className="font-headline tracking-tight text-sm font-semibold uppercase text-on-surface-variant hover:text-primary transition-colors duration-300"
          href="#"
        >
          Solutions
        </a>
        <a
          className="font-headline tracking-tight text-sm font-semibold uppercase text-on-surface-variant hover:text-primary transition-colors duration-300"
          href="#"
        >
          Infrastructure
        </a>
        <div className="h-4 w-px bg-outline-variant/30"></div>
        <a
          className="font-headline tracking-tight text-sm font-semibold uppercase text-on-surface-variant hover:text-primary transition-colors duration-300"
          href="#"
        >
          Login
        </a>
      </div>
    </header>
  );
};

export default AuthHeader;
