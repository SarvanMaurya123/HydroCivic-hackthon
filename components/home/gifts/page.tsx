"use client";

import { Gift, HandHeart, Medal, ArrowRight, Star, Users, TrendingUp } from "lucide-react";

const rewards = [
    {
        title: "Community Gift",
        description:
            "Every month, our top civic contributors receive a curated recognition package — from local business vouchers to city-sponsored experiences.",
        icon: Gift,
        tag: "Monthly",
        stat: "1,200+ gifted",
        color: {
            bg: "bg-[#fef4ec]",
            border: "border-[#f5dcc4]",
            icon: "bg-[#fde8d0] text-[#c26a2d]",
            tag: "bg-[#fde8d0] text-[#c26a2d]",
            accent: "bg-[#c26a2d]",
        },
    },
    {
        title: "Service Badge",
        description:
            "Earn verified digital credentials that count toward municipal loyalty programs — redeemable for transit passes, park permits, and more.",
        icon: Medal,
        tag: "Ongoing",
        stat: "8,400+ earned",
        color: {
            bg: "bg-[#26413c]",
            border: "border-[#26413c]",
            icon: "bg-[#7ecfb0]/20 text-[#7ecfb0]",
            tag: "bg-[#7ecfb0]/20 text-[#7ecfb0]",
            accent: "bg-[#7ecfb0]",
        },
        featured: true,
    },
    {
        title: "Impact Grant",
        description:
            "High-impact reporters gain priority access to local sustainability programs, green infrastructure grants, and city planning consultations.",
        icon: HandHeart,
        tag: "Quarterly",
        stat: "340+ granted",
        color: {
            bg: "bg-[#eef6f0]",
            border: "border-[#c3dfc7]",
            icon: "bg-[#e7f3e7] text-[#2d6a47]",
            tag: "bg-[#e7f3e7] text-[#2d6a47]",
            accent: "bg-[#2d6a47]",
        },
    },
];

const trustStats = [
    { icon: Star, value: "4.9/5", label: "Citizen Rating" },
    { icon: Users, value: "32K+", label: "Active Reporters" },
    { icon: TrendingUp, value: "94%", label: "Issue Resolution" },
];

export default function GiftsSection() {
    return (
        <section className="bg-[#f7f4ee] py-24 overflow-hidden">
            <div className="max-w-6xl mx-auto px-6">

                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#6e8a6f] mb-3">
                        Civic Rewards
                    </p>
                    <h2 className="text-4xl md:text-5xl font-black text-[#1f2e2a] leading-tight">
                        The city rewards those who{" "}
                        <span className="text-[#26413c] relative inline-block">
                            show up.
                            <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-[#26413c]/25 rounded-full" />
                        </span>
                    </h2>
                    <p className="mt-5 text-[15px] text-[#5a625f] leading-relaxed">
                        When citizens report critical issues, the city responds with
                        recognition, gifts, and incentives to keep communities engaged and
                        infrastructure running smoothly.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid gap-5 md:grid-cols-3">
                    {rewards.map((reward) => (
                        <article
                            key={reward.title}
                            className={`relative rounded-3xl border p-7 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${reward.color.bg} ${reward.color.border} ${reward.featured ? "shadow-2xl shadow-[#26413c]/25 scale-[1.02]" : "shadow-lg shadow-[#1f2e2a]/8"
                                }`}
                        >
                            {/* Featured label */}
                            {reward.featured && (
                                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                                    <span className="bg-[#7ecfb0] text-[#0a1f1b] text-[11px] font-bold px-4 py-1 rounded-full tracking-wide shadow-md whitespace-nowrap">
                                        ★ Most Popular
                                    </span>
                                </div>
                            )}

                            {/* Icon + tag row */}
                            <div className="flex items-start justify-between">
                                <div className={`flex h-13 w-13 items-center justify-center rounded-2xl p-3 ${reward.color.icon}`}>
                                    <reward.icon className="h-6 w-6" />
                                </div>
                                <span className={`text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${reward.color.tag}`}>
                                    {reward.tag}
                                </span>
                            </div>

                            {/* Text */}
                            <div className="flex flex-col gap-2 flex-1">
                                <h3 className={`text-[20px] font-black leading-snug ${reward.featured ? "text-white" : "text-[#1f2e2a]"}`}>
                                    {reward.title}
                                </h3>
                                <p className={`text-[14px] leading-relaxed ${reward.featured ? "text-white/70" : "text-[#5a625f]"}`}>
                                    {reward.description}
                                </p>
                            </div>

                            {/* Divider */}
                            <div className={`h-px w-full ${reward.featured ? "bg-white/15" : "bg-[#d8dfd2]"}`} />

                            {/* Footer */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className={`h-2 w-2 rounded-full ${reward.color.accent}`} />
                                    <span className={`text-[12px] font-semibold ${reward.featured ? "text-white/60" : "text-[#7a847d]"}`}>
                                        {reward.stat}
                                    </span>
                                </div>
                                <button className={`flex items-center gap-1.5 text-[13px] font-semibold transition-colors ${reward.featured
                                    ? "text-[#7ecfb0] hover:text-white"
                                    : "text-[#26413c] hover:text-[#1a2e28]"
                                    }`}>
                                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Trust stats bar */}
                <div className="mt-14 rounded-3xl border border-[#d8dfd2] bg-white/70 backdrop-blur-sm px-8 py-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e1e6dc]">
                        {trustStats.map((s) => (
                            <div key={s.label} className="flex items-center justify-center gap-4 py-4 md:py-0">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#26413c]/8">
                                    <s.icon className="h-5 w-5 text-[#26413c]" />
                                </div>
                                <div>
                                    <p className="text-[22px] font-black text-[#1f2e2a] leading-none">{s.value}</p>
                                    <p className="text-[12px] text-[#7a847d] mt-0.5 font-medium">{s.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}