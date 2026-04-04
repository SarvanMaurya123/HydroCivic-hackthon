"use client";

import { Camera, MapPin, Send, CheckCircle2, ArrowRight } from "lucide-react";

const steps = [
    {
        step: "01",
        title: "Capture the Issue",
        description:
            "Spot a potential problem — a leak, blockage, or damaged pipe. Open the app and take a clear photo. Our AI will auto-classify the issue type and severity level for you.",
        icon: Camera,
        tag: "Takes ~10 seconds",
        tip: "Good lighting helps our team assess faster.",
        color: {
            icon: "bg-[#fde8d0] text-[#c26a2d]",
            step: "text-[#c26a2d]",
            tag: "bg-[#fef4ec] text-[#c26a2d] border-[#f5dcc4]",
            bar: "bg-[#c26a2d]",
            glow: "bg-[#fde8d0]/60",
        },
    },
    {
        step: "02",
        title: "Pin the Location",
        description:
            "The app auto-detects your GPS coordinates. Drag the pin to the exact spot on the live city map. Add a street landmark or building reference to help our technicians navigate faster.",
        icon: MapPin,
        tag: "Auto-detects GPS",
        tip: "Pinpoint accuracy reduces response time by 40%.",
        color: {
            icon: "bg-[#26413c] text-[#7ecfb0]",
            step: "text-[#26413c]",
            tag: "bg-[#e7f3e7] text-[#2d6a47] border-[#c3dfc7]",
            bar: "bg-[#26413c]",
            glow: "bg-[#7ecfb0]/20",
        },
        featured: true,
    },
    {
        step: "03",
        title: "Submit & Track",
        description:
            "Set urgency level, add optional notes, and hit submit. You'll receive real-time status updates as your report moves from triage to dispatch to resolved — all in the app.",
        icon: Send,
        tag: "Live status updates",
        tip: "Most reports are acknowledged within 9 minutes.",
        color: {
            icon: "bg-[#e7f3e7] text-[#2d6a47]",
            step: "text-[#2d6a47]",
            tag: "bg-[#eef6f0] text-[#2d6a47] border-[#c3dfc7]",
            bar: "bg-[#2d6a47]",
            glow: "bg-[#bcd9c3]/40",
        },
    },
];

const outcomes = [
    { value: "9 min", label: "Avg. acknowledgement" },
    { value: "94%", label: "Resolution rate" },
    { value: "3 steps", label: "To file a report" },
];

export default function HowItWorks() {
    return (
        <section className="relative overflow-hidden py-24 bg-[#f7f4ee]">
            <div className="pointer-events-none absolute -top-24 right-[-140px] h-[360px] w-[360px] rounded-full bg-[#cfe3cf]/40 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 left-[-160px] h-[380px] w-[380px] rounded-full bg-[#e7d8bf]/50 blur-3xl" />

            <div className="max-w-6xl mx-auto px-6 relative z-10">

                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <p className="text-[11px] font-semibold tracking-[0.25em] text-[#6e8a6f] uppercase mb-3">
                        Community Engagement
                    </p>
                    <h2 className="text-4xl md:text-5xl font-black text-[#1f2e2a] leading-tight">
                        Report an issue in{" "}
                        <span className="text-[#26413c] relative inline-block">
                            3 simple steps.
                            <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-[#26413c]/25 rounded-full" />
                        </span>
                    </h2>
                    <p className="mt-5 text-[#5a625f] text-[16px] leading-relaxed">
                        Ensuring water security is a collaborative effort. Follow these
                        simple steps to help maintain our city's infrastructure — no
                        technical knowledge required.
                    </p>
                </div>

                {/* Steps grid */}
                <div className="relative grid gap-5 md:grid-cols-3">
                    {/* Connector line */}
                    <div className="hidden md:block absolute top-[52px] left-[calc(16.67%+32px)] right-[calc(16.67%+32px)] h-[2px] border-t-2 border-dashed border-[#c4d0c0] z-0" />

                    {steps.map((step, i) => (
                        <div
                            key={step.title}
                            className={`relative rounded-3xl border p-7 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl z-10 ${step.featured
                                ? "border-[#26413c]/30 bg-[#26413c] shadow-2xl shadow-[#26413c]/20 scale-[1.03]"
                                : "border-[#d9e2d7] bg-white shadow-md shadow-[#1f2e2a]/6"
                                }`}
                        >
                            {/* Glow blob */}
                            <div className={`pointer-events-none absolute -top-8 -right-8 h-28 w-28 rounded-full blur-2xl ${step.color.glow}`} />

                            {/* Step number + icon row */}
                            <div className="flex items-center justify-between relative">
                                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${step.color.icon}`}>
                                    <step.icon className="h-6 w-6" />
                                </div>
                                <span className={`text-[40px] font-black leading-none opacity-20 ${step.featured ? "text-white" : step.color.step}`}>
                                    {step.step}
                                </span>
                            </div>

                            {/* Tag */}
                            <span className={`self-start text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border ${step.color.tag}`}>
                                {step.tag}
                            </span>

                            {/* Text */}
                            <div className="flex flex-col gap-2 flex-1">
                                <h3 className={`text-[20px] font-black leading-snug ${step.featured ? "text-white" : "text-[#1f2e2a]"}`}>
                                    {step.title}
                                </h3>
                                <p className={`text-[14px] leading-relaxed ${step.featured ? "text-white/70" : "text-[#5a625f]"}`}>
                                    {step.description}
                                </p>
                            </div>

                            {/* Divider */}
                            <div className={`h-px w-full ${step.featured ? "bg-white/15" : "bg-[#e2e8df]"}`} />

                            {/* Tip footer */}
                            <div className="flex items-start gap-2">
                                <CheckCircle2 className={`h-4 w-4 mt-0.5 shrink-0 ${step.featured ? "text-[#7ecfb0]" : "text-[#6e8a6f]"}`} />
                                <p className={`text-[12px] leading-relaxed ${step.featured ? "text-white/60" : "text-[#7a847d]"}`}>
                                    {step.tip}
                                </p>
                            </div>

                            {/* Arrow connector (mobile) */}
                            {i < steps.length - 1 && (
                                <div className="md:hidden flex justify-center pt-1">
                                    <ArrowRight className={`h-5 w-5 rotate-90 ${step.featured ? "text-[#7ecfb0]/50" : "text-[#b8c3b6]"}`} />
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Bottom outcomes bar */}
                <div className="mt-14 rounded-3xl border border-[#d8dfd2] bg-white/70 backdrop-blur-sm px-8 py-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e1e6dc]">
                        {outcomes.map((o) => (
                            <div key={o.label} className="flex flex-col items-center justify-center gap-1 py-4 md:py-0 text-center">
                                <p className="text-[28px] font-black text-[#1f2e2a] leading-none">{o.value}</p>
                                <p className="text-[12px] text-[#7a847d] font-medium mt-0.5 uppercase tracking-wider">{o.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}