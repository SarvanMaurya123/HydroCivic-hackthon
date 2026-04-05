import React from "react";

const alertsData = [
  {
    id: "AL-Critical",
    title: "Critical Leak Detected",
    desc: "Main valve pressure drop detected at Sector 4G (Waterfront District). Telemetry indicates a possible 400L/min flow loss.",
    severity: "High Severity",
    type: "Critical",
    icon: "water_damage",
    time: "2 mins ago",
    location: "Sector 4G, Waterfront District",
    node: "Node: SV-402",
    tag: "error",
    actions: ["Dispatch Team", "View Details"],
  },
  {
    id: "AL-Sensor",
    title: "Sensor Offline",
    desc: "Ultrasonic sensor TS-89 has stopped transmitting heartbeat signal. Potential power failure or physical interference.",
    severity: "Medium Severity",
    type: "Sensor",
    icon: "sensors_off",
    time: "14 mins ago",
    location: "North Reservoir Intake",
    node: "Node: TS-89",
    tag: "stone",
    actions: ["Reset Node", "Dismiss"],
  },
  {
    id: "AL-Citizen",
    title: "Citizen Priority Report",
    desc: "Multiple reports of 'cloudy water' in the Hillside Residential area. Corresponds with scheduled maintenance in adjacent grid.",
    severity: "Active Ticket",
    type: "Report",
    icon: "record_voice_over",
    time: "32 mins ago",
    location: "Hillside Residential",
    reportCount: "12 Reporting Citizens",
    tag: "primary",
    actions: ["Notify Residents", "Open Ticket"],
  },
  {
    id: "AL-Update",
    title: "Firmware Update Required",
    desc: "Network gateway V.2.1 is available. Improves encryption for SCADA communications across all municipal nodes.",
    severity: "System Task",
    type: "System",
    icon: "browser_updated",
    time: "2 hours ago",
    tag: "tertiary",
    actions: ["Deploy Patch"],
  },
];

export const AlertFeedList = () => {
  return (
    <div className="space-y-6">
      {alertsData.map((alert) => (
        <div
          key={alert.id}
          className={`group bg-white dark:bg-stone-900 p-8 rounded-[40px] flex flex-col md:flex-row gap-8 shadow-[0_24px_48px_rgba(27,28,28,0.04)] border border-stone-100 dark:border-stone-800 transition-all hover:translate-y-[-4px] hover:shadow-2xl relative overflow-hidden`}
        >
          {/* Severity Border Indicator */}
          <div
            className={`absolute left-0 top-0 bottom-0 w-2 ${
              alert.tag === "error"
                ? "bg-error shadow-[0_0_12px_rgba(186,26,26,0.3)]"
                : alert.tag === "primary"
                ? "bg-primary"
                : alert.tag === "tertiary"
                ? "bg-tertiary shadow-[0_0_12px_rgba(158,58,105,0.3)]"
                : "bg-surface-container-highest"
            }`}
          ></div>

          {/* Icon Container */}
          <div
            className={`flex-shrink-0 w-20 h-20 rounded-[32px] flex items-center justify-center transition-all group-hover:scale-110 ${
              alert.tag === "error"
                ? "bg-error-container/40 text-error"
                : alert.tag === "primary"
                ? "bg-primary-container/40 text-primary font-black"
                : alert.tag === "tertiary"
                ? "bg-tertiary-fixed/40 text-tertiary"
                : "bg-stone-100 dark:bg-stone-800 text-stone-400 font-bold"
            }`}
          >
            <span
              className="material-symbols-outlined text-4xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              {alert.icon}
            </span>
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <h3 className="text-2xl font-black font-headline tracking-tighter text-on-surface group-hover:text-primary transition-colors">
                {alert.title}
              </h3>
              <span
                className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${
                  alert.tag === "error"
                    ? "bg-error-container text-on-error-container"
                    : alert.tag === "primary"
                    ? "bg-secondary-container text-on-secondary-container"
                    : alert.tag === "tertiary"
                    ? "bg-tertiary-fixed text-on-tertiary-fixed"
                    : "bg-stone-100 dark:bg-stone-800 text-stone-500"
                }`}
              >
                {alert.severity}
              </span>
            </div>
            <p className="text-on-surface-variant text-base font-medium leading-relaxed mb-6 group-hover:text-on-surface transition-colors">
              {alert.desc}
            </p>

            <div className="flex flex-wrap items-center gap-y-4 gap-x-8 text-[10px] font-black uppercase tracking-widest text-stone-400">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base">schedule</span>
                {alert.time}
              </div>
              {alert.location && (
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">location_on</span>
                  {alert.location}
                </div>
              )}
              {alert.node && (
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined text-base font-black">hub</span>
                  {alert.node}
                </div>
              )}
              {alert.reportCount && (
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined text-base font-black">group</span>
                  {alert.reportCount}
                </div>
              )}
            </div>
          </div>

          {/* Action Module */}
          <div className="flex flex-col md:w-48 gap-3 justify-center">
            {alert.actions.map((action, i) => (
              <button
                key={i}
                className={`w-full py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 shadow-sm transform hover:translate-y-[-2px] ${
                  i === 0
                    ? alert.tag === "error"
                      ? "bg-primary text-white shadow-xl shadow-primary/20 hover:bg-stone-900"
                      : alert.tag === "primary"
                      ? "bg-primary text-white shadow-xl shadow-primary/20 hover:bg-stone-900"
                      : alert.tag === "tertiary"
                      ? "bg-secondary text-white shadow-xl shadow-secondary/20 hover:bg-stone-900 font-bold"
                      : "bg-primary-container text-on-primary-container hover:bg-stone-200"
                    : "bg-stone-50 dark:bg-stone-800 text-on-surface-variant hover:bg-white dark:hover:bg-stone-700 border border-stone-100 dark:border-stone-800"
                }`}
              >
                {action}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
