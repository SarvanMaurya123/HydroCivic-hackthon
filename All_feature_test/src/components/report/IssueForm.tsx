"use client";

import React, { useState } from "react";

const IssueForm = () => {
  const [category, setCategory] = useState<string | null>(null);

  const categories = [
    { id: "leak", name: "Main Pipe Leak", icon: "water_damage" },
    { id: "quality", name: "Water Quality", icon: "science" },
    { id: "pressure", name: "Low Pressure", icon: "speed" },
    { id: "sewer", name: "Sewer Issue", icon: "stroller" },
    { id: "meter", name: "Meter Damage", icon: "account_balance_wallet" },
    { id: "other", name: "Other Issue", icon: "more_horiz" },
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-on-surface font-headline mb-2">
          What are you reporting today?
        </h2>
        <p className="text-stone-500 font-medium">
          Select a category to help us route your request to the right team.
        </p>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`p-6 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center gap-3 active:scale-95 ${
              category === cat.id
                ? "border-primary bg-primary/5 text-primary shadow-lg shadow-primary/10"
                : "border-stone-100 hover:border-stone-200 bg-white text-stone-500"
            }`}
          >
            <span
              className={`material-symbols-outlined text-4xl ${
                category === cat.id ? "FILL" : ""
              }`}
              style={{
                fontVariationSettings: category === cat.id ? "'FILL' 1" : "",
              }}
            >
              {cat.icon}
            </span>
            <span className="font-bold text-xs uppercase tracking-wider text-center">
              {cat.name}
            </span>
          </div>
        ))}
      </div>

      {/* Evidence Canvas */}
      <div className="mb-12">
        <label className="block text-sm font-bold text-on-surface mb-4 font-headline uppercase tracking-widest">
          Add Evidence
        </label>
        <div className="aspect-video w-full rounded-3xl border-4 border-dashed border-stone-100 bg-stone-50 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-stone-100 transition-colors group">
          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-stone-400 group-hover:text-primary transition-colors shadow-sm">
            <span className="material-symbols-outlined text-3xl">
              add_a_photo
            </span>
          </div>
          <div className="text-center">
            <p className="font-bold text-stone-600">Take a photo or upload</p>
            <p className="text-xs text-stone-400 font-medium mt-1">
              Supports JPG, PNG (Max 10MB)
            </p>
          </div>
        </div>
      </div>

      {/* Details Form */}
      <div className="space-y-8 mb-24">
        <div>
          <label className="block text-sm font-bold text-on-surface mb-4 font-headline uppercase tracking-widest">
            Detailed Description
          </label>
          <textarea
            className="w-full bg-stone-50 border-none rounded-2xl p-6 text-on-surface font-medium focus:ring-2 focus:ring-primary/20 min-h-[120px] placeholder:text-stone-300 transition-all"
            placeholder="Help us identify the exact problem (e.g. 'Water is bubbling up from the sidewalk near the fire hydrant')"
          ></textarea>
        </div>

        <div>
          <label className="block text-sm font-bold text-on-surface mb-4 font-headline uppercase tracking-widest">
            Location Status
          </label>
          <div className="bg-stone-50 rounded-2xl p-4 flex items-center gap-4 border border-stone-100">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-xl">location_on</span>
            </div>
            <div className="flex-grow">
              <p className="text-sm font-bold text-on-surface">Auto-detected Location</p>
              <p className="text-xs text-stone-500 font-medium tracking-tight">Municipal District 7, Sector 24-B</p>
            </div>
            <button className="text-xs font-bold text-primary uppercase tracking-widest hover:underline">
              Change
            </button>
          </div>
        </div>
      </div>

      {/* Fixed Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur-md border-t border-stone-100 z-50 flex justify-center">
        <div className="max-w-4xl w-full flex gap-4">
          <button className="flex-grow h-16 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.01] active:scale-95 transition-all text-sm uppercase tracking-widest font-headline">
            Submit Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default IssueForm;
