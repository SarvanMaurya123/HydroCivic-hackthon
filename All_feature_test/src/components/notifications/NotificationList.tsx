"use client";

import React from "react";
import NotificationCard from "./NotificationCard";

const NotificationList = () => {
  const notifications = [
    {
      type: "success" as const,
      title: "Your report has been resolved",
      description:
        "The reported leak on Maple Street (Case #8821) has been successfully repaired by the field team. Thank you for your civic contribution.",
      time: "2 mins ago",
    },
    {
      type: "system" as const,
      title: "Scheduled Maintenance: District 4",
      description:
        "Water pressure may fluctuate in your area between 2:00 AM and 5:00 AM on Wednesday due to main valve replacement.",
      time: "3 hours ago",
    },
    {
      type: "reward" as const,
      title: "Civic Reward Earned",
      description:
        "You've reached the 'Water Guardian' milestone! 500 bonus points have been added to your profile.",
      time: "Yesterday",
      progress: 80,
    },
    {
      type: "info" as const,
      title: "Monthly Quality Report Published",
      description:
        "The October 2023 Water Quality Analysis for your district is now available for review.",
      time: "Oct 24",
    },
    {
      type: "update" as const,
      title: "Report #9012 Updated",
      description:
        "A technician has been dispatched to investigate the water pressure drop reported on Oak Lane.",
      time: "Oct 22",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-6">
        {notifications.map((n, i) => (
          <NotificationCard key={i} {...n} />
        ))}
      </div>

      <div className="mt-16 p-12 text-center rounded-2xl bg-surface-container-low">
        <p className="text-sm text-stone-400 mb-2">
          You've caught up with all notifications from the last 30 days.
        </p>
        <button className="text-xs font-bold text-primary uppercase tracking-widest hover:underline transition-all">
          Archive Older Notifications
        </button>
      </div>
    </div>
  );
};

export default NotificationList;
