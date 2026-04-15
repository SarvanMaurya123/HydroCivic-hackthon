import React from "react";
import Link from "next/link";

const TransactionalHeader = () => {
  return (
    <header className="bg-white/80 dark:bg-stone-900/80 backdrop-blur-md flex justify-between items-center px-6 h-16 w-full fixed top-0 z-40 border-b border-stone-200/50">
      <div className="flex items-center gap-4">
        <Link
          href="/dashboard"
          className="text-stone-600 hover:bg-stone-100 p-2 rounded-xl transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <span className="text-xl font-bold tracking-tight text-green-800 dark:text-green-300 font-headline">
          HydroCivic
        </span>
      </div>
      <div className="flex gap-4">
        <span className="material-symbols-outlined text-stone-600 cursor-pointer hover:text-primary transition-colors">
          help_outline
        </span>
      </div>
    </header>
  );
};

export default TransactionalHeader;
