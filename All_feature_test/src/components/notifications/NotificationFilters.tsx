import React from "react";

interface NotificationFiltersProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const NotificationFilters = ({ activeFilter, onFilterChange }: NotificationFiltersProps) => {
  const filters = ["All", "Maintenance", "Alerts", "Rewards"];

  return (
    <div className="flex items-center space-x-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
      {filters.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            onClick={() => onFilterChange(filter)}
            className={`px-5 py-2 rounded-full text-xs font-bold font-['Inter'] tracking-wider uppercase transition-colors whitespace-nowrap ${
              isActive
                ? "bg-primary text-on-primary"
                : "bg-surface-container-lowest text-outline hover:bg-surface-container-low"
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
};

export default NotificationFilters;
