"use client";

import Image from "next/image";
import { ArrowDownToLine, CheckCircle2, Clock3, AlertTriangle, Activity, Wifi, RefreshCw } from "lucide-react";

const reports = [
    {
        label: "Critical",
        title: "Main Valve Leakage\nCentral District",
        description:
            "Detected 12 minutes ago by civic sensor node #082. Automated maintenance ticket dispatched to Unit 4. Field crew ETA: 18 minutes. Affected households: ~340.",
        ticket: "Ticket #HC-9821",
        time: "12 min ago",
        priority: "P1",
        avatars: ["JD", "HM", "KP"],
    },
    {
        label: "Active Monitoring",
        title: "Pressure Drop — Eastside Reservoir",
        description: "Showing 15% pressure variance. Auto-alert sent to Zone Engineer.",
        status: "Resolved",
        time: "34 min ago",
    },
    {
        label: "Citizen Report",
        title: "Clogged Drain at 5th & Main",
        description: "High priority given incoming rain forecast. Crew assigned.",
        time: "2h ago",
        urgency: "High",
    },
    {
        label: "Purity Scan Complete",
        title: "Zone 7 water quality meets all 2024 environmental safety standards.",
    },
];

const liveStats = [
    { label: "Active Alerts", value: "4", icon: AlertTriangle, color: "text-[#c26a2d] bg-[#fef4ec]" },
    { label: "Sensors Online", value: "218", icon: Wifi, color: "text-[#2d6a47] bg-[#e7f3e7]" },
    { label: "Resolved Today", value: "31", icon: CheckCircle2, color: "text-[#26413c] bg-[#dfead9]" },
    { label: "Avg Response", value: "9m", icon: Activity, color: "text-[#1f2e2a] bg-[#f1f4ee]" },
];

export default function RecentReports() {
    return (
        <section className="relative overflow-hidden bg-[#f5f1e8] py-24">
            {/* Background blobs */}
            <div className="pointer-events-none absolute -top-24 right-[-160px] h-[320px] w-[320px] rounded-full bg-[#bcd9c3]/45 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-36 left-[-200px] h-[380px] w-[380px] rounded-full bg-[#e6d7bd]/55 blur-3xl" />
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.05]"
                style={{
                    backgroundImage: "radial-gradient(#7aa089 1px, transparent 1px)",
                    backgroundSize: "26px 26px",
                }}
            />

            <div className="mx-auto max-w-6xl px-6 relative z-10">

                {/* Header */}
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
                    <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#6e8a6f] mb-3">
                            Real-time Data
                        </p>
                        <h2 className="text-4xl md:text-5xl font-black text-[#1f2e2a] leading-tight">
                            Recent Reports
                        </h2>
                        <p className="mt-3 max-w-xl text-[15px] text-[#5a625f] leading-relaxed">
                            Live operational updates from sensors and citizen reports,
                            prioritized by urgency and routed to the right teams instantly.
                        </p>
                    </div>
                    <button className="inline-flex items-center gap-2 rounded-full border border-[#d2dacb] bg-white/70 px-5 py-2.5 text-[13px] font-semibold text-[#3f5e4b] shadow-sm transition hover:-translate-y-0.5 hover:bg-white shrink-0">
                        View full archive <span className="text-base">→</span>
                    </button>
                </div>

                {/* Live stats bar */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
                    {liveStats.map((s) => (
                        <div key={s.label} className="rounded-2xl border border-[#d8dfd2] bg-white/80 px-5 py-4 flex items-center gap-3">
                            <div className={`flex h-9 w-9 items-center justify-center rounded-xl shrink-0 ${s.color}`}>
                                <s.icon className="h-4 w-4" />
                            </div>
                            <div>
                                <p className="text-[20px] font-black text-[#1f2e2a] leading-none">{s.value}</p>
                                <p className="text-[11px] text-[#7a847d] mt-0.5 font-medium">{s.label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Main grid */}
                <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">

                    {/* Featured critical card */}
                    <article className="relative overflow-hidden rounded-3xl border border-[#fbbf7a]/60 bg-white p-8 shadow-xl shadow-[#c26a2d]/10 flex flex-col gap-6">
                        {/* Glow */}
                        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#fef4ec]/80 blur-3xl pointer-events-none" />

                        {/* Top row */}
                        <div className="flex items-start justify-between gap-4 relative">
                            <span className="inline-flex items-center gap-2 rounded-full bg-[#fde8d0] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#c26a2d]">
                                <span className="h-2 w-2 rounded-full bg-[#c26a2d] animate-pulse" />
                                {reports[0].label}
                            </span>
                            <div className="flex items-center gap-2">
                                <span className="text-[11px] font-bold text-white bg-[#c26a2d] px-2.5 py-1 rounded-full">
                                    {reports[0].priority}
                                </span>
                                <span className="text-[12px] text-[#9aa59b] flex items-center gap-1">
                                    <Clock3 className="h-3.5 w-3.5" /> {reports[0].time}
                                </span>
                            </div>
                        </div>

                        {/* Title & desc */}
                        <div className="relative">
                            <h3 className="text-[28px] md:text-[34px] font-black text-[#1f2e2a] leading-tight whitespace-pre-line">
                                {reports[0].title}
                            </h3>
                            <p className="mt-3 text-[15px] leading-relaxed text-[#5a625f]">
                                {reports[0].description}
                            </p>
                        </div>

                        {/* Progress bar */}
                        <div>
                            <div className="flex justify-between mb-1.5">
                                <span className="text-[12px] font-semibold text-[#5a625f]">Crew dispatch progress</span>
                                <span className="text-[12px] font-bold text-[#c26a2d]">65%</span>
                            </div>
                            <div className="h-2 w-full bg-[#fde8d0] rounded-full overflow-hidden">
                                <div className="h-full w-[65%] bg-[#c26a2d] rounded-full" />
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#f0e8dc]">
                            <div className="flex items-center gap-2">
                                <div className="flex -space-x-2">
                                    {reports[0].avatars?.map((avatar) => (
                                        <span
                                            key={avatar}
                                            className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#dfead9] text-[10px] font-bold text-[#315041] shadow-sm"
                                        >
                                            {avatar}
                                        </span>
                                    ))}
                                </div>
                                <span className="text-[12px] text-[#7a847d]">3 responders assigned</span>
                            </div>
                            <span className="rounded-full bg-[#f1f5ef] px-3 py-1 text-[12px] font-semibold text-[#4c5f56] border border-[#dde5d8]">
                                {reports[0].ticket}
                            </span>
                        </div>
                    </article>

                    {/* Right column */}
                    <div className="flex flex-col gap-4">

                        {/* Pressure Drop */}
                        <article className="rounded-2xl border border-[#d8dfd2] bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg flex flex-col gap-3">
                            <div className="flex items-start justify-between">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9aa59b]">
                                    {reports[1].label}
                                </p>
                                <span className="text-[11px] text-[#9aa59b] flex items-center gap-1">
                                    <Clock3 className="h-3 w-3" /> {reports[1].time}
                                </span>
                            </div>
                            <h3 className="text-[16px] font-bold text-[#1f2e2a] leading-snug">
                                {reports[1].title}
                            </h3>
                            <p className="text-[13px] text-[#5a625f] leading-relaxed">
                                {reports[1].description}
                            </p>
                            <div className="inline-flex items-center gap-2 rounded-full bg-[#e7f3e7] px-3 py-1 text-[12px] font-semibold text-[#2d6a47] self-start">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                {reports[1].status}
                            </div>
                        </article>

                        {/* Clogged Drain */}
                        <article className="rounded-2xl border border-[#d8dfd2] bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg flex flex-col gap-3">
                            <div className="flex items-start justify-between">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9aa59b]">
                                    {reports[2].label}
                                </p>
                                <span className="text-[11px] bg-[#fde8d0] text-[#c26a2d] font-semibold px-2.5 py-0.5 rounded-full">
                                    {reports[2].urgency}
                                </span>
                            </div>
                            <h3 className="text-[16px] font-bold text-[#1f2e2a] leading-snug">
                                {reports[2].title}
                            </h3>
                            <p className="text-[13px] text-[#5a625f] leading-relaxed">
                                {reports[2].description}
                            </p>
                            <div className="inline-flex items-center gap-2 rounded-full bg-[#f2f4f1] px-3 py-1 text-[12px] font-semibold text-[#6c766f] self-start">
                                <Clock3 className="h-3.5 w-3.5" />
                                {reports[2].time}
                            </div>
                        </article>

                        {/* Purity scan */}
                        <article className="flex items-center gap-4 rounded-2xl border border-[#c3dfc7] bg-[#eef6f0] p-4 shadow-sm">
                            <div className="relative h-16 w-20 overflow-hidden rounded-xl border border-[#c3dfc7] shrink-0">
                                <Image
                                    src="/impact.jpg"
                                    alt="Purity scan"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6e8a6f] mb-1">
                                    {reports[3].label}
                                </p>
                                <p className="text-[13px] font-semibold text-[#1f2e2a] leading-snug">
                                    {reports[3].title}
                                </p>
                            </div>
                            <button className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#c3dfc7] bg-white text-[#2d6a47] hover:bg-[#dfead9] transition shrink-0">
                                <ArrowDownToLine className="h-4 w-4" />
                            </button>
                        </article>

                    </div>
                </div>

                {/* Bottom refresh row */}
                <div className="mt-8 flex items-center justify-between px-1">
                    <p className="text-[12px] text-[#9aa59b] flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2d6a47] animate-pulse inline-block" />
                        Live — updates every 30 seconds
                    </p>
                    <button className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#3f5e4b] hover:text-[#1f2e2a] transition">
                        <RefreshCw className="h-3.5 w-3.5" /> Refresh now
                    </button>
                </div>

            </div>
        </section>
    );
}