import React from "react";

interface RewardCardProps {
  title: string;
  image: string;
  date: string;
  status: "Shipped" | "Pending" | "Delivered";
}

const RewardCard: React.FC<RewardCardProps> = ({
  title,
  image,
  date,
  status,
}) => {
  const statusColors = {
    Shipped: "bg-secondary-container text-on-secondary-container",
    Pending: "bg-surface-container-highest text-outline",
    Delivered: "bg-secondary-container text-on-secondary-container",
  };

  return (
    <div className="flex gap-4 items-center group cursor-pointer hover:bg-stone-50 p-2 rounded-xl transition-all">
      <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-surface-container-low border border-stone-100">
        <img alt={title} className="w-full h-full object-cover" src={image} />
      </div>
      <div className="flex-grow">
        <h4 className="font-bold text-sm leading-tight text-on-surface">
          {title}
        </h4>
        <div className="flex items-center gap-2 mt-1">
          <span
            className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-tighter ${statusColors[status]}`}
          >
            {status}
          </span>
          <span className="text-[10px] text-stone-500 font-medium">{date}</span>
        </div>
      </div>
      <button className="text-stone-400 group-hover:text-primary transition-colors">
        <span className="material-symbols-outlined text-lg">chevron_right</span>
      </button>
    </div>
  );
};

export default RewardCard;
