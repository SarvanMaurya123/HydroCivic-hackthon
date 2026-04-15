import React from "react";

interface MetricCardProps {
  label: string;
  value: string | number;
  badgeContent: string;
  badgeType?: "success" | "info" | "warning";
  progress?: number;
}

const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  badgeContent,
  badgeType = "success",
  progress,
}) => {
  const badgeColors = {
    success: "bg-primary/10 text-primary",
    info: "bg-tertiary/10 text-tertiary",
    warning: "bg-orange-100 text-orange-600",
  };

  return (
    <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl transition-all hover:translate-y-[-4px] shadow-sm border border-stone-100 dark:border-stone-800">
      <p className="font-body uppercase tracking-widest text-[10px] font-bold text-stone-400 mb-1">
        {label}
      </p>
      <div className="flex items-end justify-between">
        <h4 className="text-3xl font-black font-headline tracking-tighter text-on-surface">
          {value}
        </h4>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded ${badgeColors[badgeType]}`}
        >
          {badgeContent}
        </span>
      </div>
      {progress !== undefined && (
        <div className="mt-4 h-1.5 w-full bg-stone-50 dark:bg-stone-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-container transition-all duration-1000"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}
    </div>
  );
};

export default MetricCard;
