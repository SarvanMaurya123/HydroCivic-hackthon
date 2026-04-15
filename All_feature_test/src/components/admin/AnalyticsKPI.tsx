import React from "react";

interface AnalyticsKPIProps {
  label: string;
  value: string | number;
  unit?: string;
  trend: string;
  trendType?: "positive" | "negative" | "record";
  icon: string;
  accentColor: string;
}

const AnalyticsKPI = ({
  label,
  value,
  unit,
  trend,
  trendType = "positive",
  icon,
  accentColor,
}: AnalyticsKPIProps) => {
  const trendStyles = {
    positive: "text-green-600 bg-green-50 dark:bg-green-900/30",
    negative: "text-error bg-error/10",
    record: "text-primary bg-primary/10",
  };

  return (
    <div
      className={`bg-white dark:bg-stone-900 p-8 rounded-3xl shadow-[0_24px_40px_rgba(27,28,28,0.06)] border-b-4 ${accentColor} transition-all hover:translate-y-[-4px] hover:shadow-xl`}
    >
      <div className="flex justify-between items-start mb-6">
        <div className="bg-stone-50 dark:bg-stone-800 p-3 rounded-2xl flex items-center justify-center">
          <span
            className="material-symbols-outlined text-on-surface/70"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            {icon}
          </span>
        </div>
        <span
          className={`text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-tighter ${trendStyles[trendType]}`}
        >
          {trend}
        </span>
      </div>
      <h3 className="text-stone-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2 font-label">
        {label}
      </h3>
      <div className="flex items-baseline gap-1">
        <p className="text-5xl font-black font-headline text-on-surface tracking-tighter">
          {value}
        </p>
        {unit && (
          <span className="text-xl font-medium text-stone-400 font-headline">
            {unit}
          </span>
        )}
      </div>
    </div>
  );
};

export default AnalyticsKPI;
