"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, ShieldCheck, User, TrendingUp, MapPin } from "lucide-react";

const profiles = [
    {
        name: "Alex Rivera",
        badge: "Verified Citizen",
        ward: "Ward 7",
        open: 3,
        resolved: 12,
        total: 15,
    },
    {
        name: "Priya Shah",
        badge: "Community Lead",
        ward: "Ward 12",
        open: 1,
        resolved: 19,
        total: 20,
    },
    {
        name: "Jordan Kim",
        badge: "Trusted Reporter",
        ward: "Ward 3",
        open: 2,
        resolved: 15,
        total: 17,
    },
    {
        name: "Maya Patel",
        badge: "Verified Citizen",
        ward: "Ward 9",
        open: 4,
        resolved: 8,
        total: 12,
    },
];

export default function UserCard() {
    const [activeIndex, setActiveIndex] = useState(0);
    const trackRef = useRef<HTMLDivElement | null>(null);
    const isScrolling = useRef(false);

    // Auto-advance
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % profiles.length);
        }, 3500);
        return () => clearInterval(interval);
    }, []);

    // Scroll to active card
    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        const child = track.children[activeIndex] as HTMLElement | undefined;
        if (child) {
            isScrolling.current = true;
            track.scrollTo({ left: child.offsetLeft, behavior: "smooth" });
            setTimeout(() => { isScrolling.current = false; }, 600);
        }
    }, [activeIndex]);

    // Sync dot on manual scroll
    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        const handleScroll = () => {
            if (isScrolling.current) return;
            const children = Array.from(track.children) as HTMLElement[];
            let closest = 0;
            let minDist = Infinity;
            children.forEach((child, i) => {
                const dist = Math.abs(child.offsetLeft - track.scrollLeft);
                if (dist < minDist) { minDist = dist; closest = i; }
            });
            setActiveIndex(closest);
        };
        track.addEventListener("scroll", handleScroll, { passive: true });
        return () => track.removeEventListener("scroll", handleScroll);
    }, []);

    const profile = profiles[activeIndex];
    const resolvedPct = Math.round((profile.resolved / profile.total) * 100);

    return (
        <section className="bg-[#f4f7f2] py-20 overflow-hidden">
            <div className="max-w-6xl mx-auto px-6">

                {/* Section header */}
                <div className="text-center mb-14">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#6e8a6f] mb-3">
                        Citizen Profile
                    </p>
                    <h2 className="text-4xl md:text-5xl font-black text-[#1f2e2a] leading-tight">
                        Hello, you are making<br className="hidden md:block" /> a difference.
                    </h2>
                    <p className="mt-4 text-[15px] text-[#5a625f] max-w-xl mx-auto leading-relaxed">
                        Track your reports, see current status, and keep your city informed
                        with every update you share.
                    </p>
                </div>

                {/* Two-column layout: cards left, detail right */}
                <div className="grid lg:grid-cols-2 gap-10 items-start">

                    {/* Left — scrollable cards */}
                    <div className="relative">
                        {/* Fade edge */}
                        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#f4f7f2] to-transparent z-10" />

                        <div
                            ref={trackRef}
                            className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth"
                            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                        >
                            {profiles.map((p, i) => (
                                <button
                                    key={p.name}
                                    onClick={() => setActiveIndex(i)}
                                    className={`min-w-[220px] snap-start rounded-2xl border text-left p-5 transition-all duration-300 cursor-pointer ${i === activeIndex
                                        ? "border-[#26413c] bg-[#26413c] shadow-xl shadow-[#26413c]/20"
                                        : "border-[#d8dfd2] bg-white/90 hover:border-[#26413c]/40"
                                        }`}
                                >
                                    {/* Avatar + name */}
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className={`flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${i === activeIndex ? "bg-[#7ecfb0]/20" : "bg-[#dfead9]"
                                            }`}>
                                            <User className={`h-5 w-5 ${i === activeIndex ? "text-[#7ecfb0]" : "text-[#2e503f]"}`} />
                                        </div>
                                        <div>
                                            <p className={`text-[13px] font-semibold leading-tight ${i === activeIndex ? "text-white" : "text-[#1f2e2a]"}`}>
                                                {p.name}
                                            </p>
                                            <p className={`text-[11px] mt-0.5 ${i === activeIndex ? "text-[#7ecfb0]" : "text-[#7a847d]"}`}>
                                                {p.badge}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Mini stats */}
                                    <div className="flex gap-3">
                                        <div className={`flex-1 rounded-xl p-3 ${i === activeIndex ? "bg-white/10" : "bg-[#f6f8f4] border border-[#e1e6dc]"}`}>
                                            <p className={`text-[10px] font-semibold uppercase tracking-wide ${i === activeIndex ? "text-[#7ecfb0]/70" : "text-[#7a847d]"}`}>Open</p>
                                            <p className={`text-xl font-black mt-1 ${i === activeIndex ? "text-white" : "text-[#1f2e2a]"}`}>{p.open}</p>
                                        </div>
                                        <div className={`flex-1 rounded-xl p-3 ${i === activeIndex ? "bg-white/10" : "bg-[#f6f8f4] border border-[#e1e6dc]"}`}>
                                            <p className={`text-[10px] font-semibold uppercase tracking-wide ${i === activeIndex ? "text-[#7ecfb0]/70" : "text-[#7a847d]"}`}>Done</p>
                                            <p className={`text-xl font-black mt-1 ${i === activeIndex ? "text-white" : "text-[#1f2e2a]"}`}>{p.resolved}</p>
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>

                        {/* Dots */}
                        <div className="flex items-center gap-2 mt-5">
                            {profiles.map((p, i) => (
                                <button
                                    key={p.name}
                                    onClick={() => setActiveIndex(i)}
                                    aria-label={`Go to ${p.name}`}
                                    className={`h-2 rounded-full transition-all duration-300 border-none cursor-pointer ${i === activeIndex ? "w-8 bg-[#26413c]" : "w-2 bg-[#c7d2c5] hover:bg-[#aebcae]"
                                        }`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Right — detail card (no overlap, fixed height) */}
                    <div className="rounded-3xl border border-[#d8dfd2] bg-white shadow-xl shadow-[#1f2e2a]/8 p-7 flex flex-col gap-6">

                        {/* Header */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#26413c] text-[#7ecfb0] shrink-0">
                                    <User className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="text-[17px] font-bold text-[#1f2e2a]">Hello, {profile.name}</p>
                                    <div className="flex items-center gap-1.5 mt-0.5">
                                        <MapPin className="h-3.5 w-3.5 text-[#6e8a6f]" />
                                        <p className="text-[12px] text-[#7a847d]">{profile.badge} · {profile.ward}</p>
                                    </div>
                                </div>
                            </div>
                            <span className="text-[11px] font-semibold text-[#2d6a47] bg-[#e7f3e7] px-3 py-1 rounded-full">
                                Active
                            </span>
                        </div>

                        {/* Progress bar */}
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <p className="text-[12px] font-semibold text-[#5a625f] uppercase tracking-wide">Resolution Rate</p>
                                <p className="text-[13px] font-bold text-[#1f2e2a]">{resolvedPct}%</p>
                            </div>
                            <div className="h-2.5 w-full bg-[#e8ede5] rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-[#26413c] rounded-full transition-all duration-700"
                                    style={{ width: `${resolvedPct}%` }}
                                />
                            </div>
                        </div>

                        {/* Stat cards */}
                        <div className="grid grid-cols-3 gap-3">
                            {[
                                { label: "Open Reports", value: profile.open, color: "text-[#c26a2d]", bg: "bg-[#fef4ec] border-[#f5dcc4]" },
                                { label: "Resolved", value: profile.resolved, color: "text-[#2d6a47]", bg: "bg-[#e7f3e7] border-[#c3dfc7]" },
                                { label: "Total", value: profile.total, color: "text-[#1f2e2a]", bg: "bg-[#f6f8f4] border-[#e1e6dc]" },
                            ].map((s) => (
                                <div key={s.label} className={`rounded-2xl border p-4 ${s.bg}`}>
                                    <p className="text-[10px] font-semibold uppercase tracking-wide text-[#7a847d]">{s.label}</p>
                                    <p className={`text-2xl font-black mt-1.5 ${s.color}`}>{s.value}</p>
                                </div>
                            ))}
                        </div>

                        {/* Trend line placeholder */}
                        <div className="rounded-2xl border border-[#e1e6dc] bg-[#f6f8f4] p-4 flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#26413c]/10">
                                <TrendingUp className="h-4 w-4 text-[#26413c]" />
                            </div>
                            <div>
                                <p className="text-[13px] font-semibold text-[#1f2e2a]">Great progress this month!</p>
                                <p className="text-[12px] text-[#7a847d] mt-0.5">You resolved {profile.resolved} issues — top 10% in your ward.</p>
                            </div>
                        </div>

                        {/* Badges */}
                        <div className="flex flex-wrap gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e7f3e7] px-3 py-1.5 text-[12px] font-semibold text-[#2d6a47]">
                                <ShieldCheck className="h-3.5 w-3.5" /> Trusted Reporter
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f1f4ee] px-3 py-1.5 text-[12px] font-semibold text-[#5c6b5f]">
                                <Bell className="h-3.5 w-3.5" /> Alerts Enabled
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}