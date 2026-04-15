import React from "react";

interface AdminMetricCardProps {
  label: string;
  value: string | number;
  badge?: string;
  badgeType?: "success" | "error" | "info" | "neutral";
  icon: string;
  borderColor?: string;
}

const AdminMetricCard = ({
  label,
  value,
  badge,
  badgeType = "success",
  icon,
  borderColor = "border-primary",
}: AdminMetricCardProps) => {
  const badgeStyles = {
    success: "bg-primary/10 text-primary",
    error: "bg-error/10 text-error",
    info: "bg-tertiary/10 text-tertiary",
    neutral: "bg-stone-100 text-stone-500",
  };

  const iconStyles = {
    success: "bg-primary/5 text-primary",
    error: "bg-error/5 text-error",
    info: "bg-tertiary/5 text-tertiary",
    neutral: "bg-stone-50 text-stone-400",
  };

  return (
    <div
      className={`bg-white dark:bg-stone-900 p-6 rounded-2xl border-b-4 ${borderColor} shadow-sm transition-all hover:translate-y-[-4px] hover:shadow-lg`}
    >
      <div className="flex justify-between items-start mb-6">
        <div
          className={`p-2 rounded-xl flex items-center justify-center ${iconStyles[badgeType]}`}
        >
          <span className="material-symbols-outlined text-2xl">{icon}</span>
        </div>
        {badge && (
          <span
            className={`text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-tighter ${badgeStyles[badgeType]}`}
          >
            {badge}
          </span>
        )}
      </div>
      <h3 className="text-stone-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1 font-label">
        {label}
      </h3>
      <p className="text-3xl font-black font-headline text-on-surface tracking-tighter">
        {value}
      </p>
    </div>
  );
};

export default AdminMetricCard;
