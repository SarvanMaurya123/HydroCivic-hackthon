import React from "react";

interface NotificationCardProps {
  type: "success" | "system" | "reward" | "info" | "update";
  title: string;
  description: string;
  time: string;
  progress?: number;
  isRead?: boolean;
}

const NotificationCard = ({
  type,
  title,
  description,
  time,
  progress,
  isRead = false,
}: NotificationCardProps) => {
  const typeStyles = {
    success: {
      bgColor: "bg-secondary-container",
      iconColor: "text-on-secondary-container",
      icon: "check_circle",
    },
    system: {
      bgColor: "bg-primary-fixed",
      iconColor: "text-on-primary-fixed-variant",
      icon: "water_drop",
    },
    reward: {
      bgColor: "bg-tertiary-container",
      iconColor: "text-on-tertiary-container",
      icon: "military_tech",
    },
    info: {
      bgColor: "bg-surface-container-high",
      iconColor: "text-on-surface-variant",
      icon: "info",
    },
    update: {
      bgColor: "bg-secondary-container",
      iconColor: "text-on-secondary-container",
      icon: "edit_notifications",
    },
  };

  const style = typeStyles[type] || typeStyles.info;

  return (
    <div
      className={`group flex gap-6 p-6 rounded-xl transition-all duration-300 ${
        isRead
          ? "bg-surface-container-low/50 opacity-80"
          : "bg-surface-container-lowest hover:bg-white hover:shadow-xl cursor-pointer"
      }`}
    >
      <div
        className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${style.bgColor} ${style.iconColor}`}
      >
        <span
          className="material-symbols-outlined"
          style={
            type === "success" || type === "reward"
              ? { fontVariationSettings: "'FILL' 1" }
              : {}
          }
        >
          {style.icon}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-1 gap-2">
          <h3 className="font-semibold text-on-surface leading-tight truncate">
            {title}
          </h3>
          <span className="text-xs font-label tracking-widest uppercase text-stone-400 whitespace-nowrap">
            {time}
          </span>
        </div>
        <p className="text-sm text-on-surface-variant leading-relaxed">
          {description}
        </p>

        {type === "reward" && typeof progress === "number" && (
          <div className="mt-4">
            <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-tertiary h-full transition-all duration-1000"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-[10px] mt-2 font-label uppercase tracking-tighter text-tertiary">
              {progress}% to next tier
            </p>
          </div>
        )}

        {type === "success" && (
          <div className="mt-4 flex gap-3">
            <button className="text-xs font-bold text-primary hover:underline px-0 py-0">
              View Report Details
            </button>
          </div>
        )}

        {type === "info" && (
          <button className="mt-4 flex items-center gap-2 text-xs font-bold text-primary group-hover:gap-3 transition-all">
            Download PDF <span className="material-symbols-outlined text-sm">download</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default NotificationCard;
