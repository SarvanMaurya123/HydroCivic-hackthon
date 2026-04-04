"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
    Activity,
    Droplet,
    ShieldCheck,
    Sparkles,
    Timer,
    TriangleAlert,
} from "lucide-react";

const bgImages = ["/hero1.jpg", "/hero2.jpg"];

const stats = [
    { value: "2.4M+", label: "Citizens Served" },
    { value: "98.7%", label: "Uptime Reliability" },
    { value: "340+", label: "Municipalities" },
    { value: "12s", label: "Avg. Response Time" },
];

const badges = ["ISO 14001 Certified", "Net Zero 2030", "24/7 Monitoring"];


export default function HeroSection() {
    const [current, setCurrent] = useState(0);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        setVisible(true);
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % bgImages.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative h-screen w-full -mt-15 overflow-hidden pt-10">

            {/* Background Slider */}
            {bgImages.map((img, index) => (
                <Image
                    key={index}
                    src={img}
                    alt="background"
                    fill
                    priority
                    className={`object-cover absolute transition-opacity duration-1000 ${index === current ? "opacity-100" : "opacity-0"
                        }`}
                />
            ))}

            {/* Multi-layer overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a1f1b]/70 via-[#0a1f1b]/55 to-[#0a1f1b]/80 z-10" />

            {/* Subtle grid texture */}
            <div
                className="absolute inset-0 z-10 opacity-[0.04]"
                style={{
                    backgroundImage:
                        "linear-gradient(#7ecfb0 1px, transparent 1px), linear-gradient(90deg, #7ecfb0 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            {/* Main Content — fully centered */}
            <div className="relative z-20 max-w-4xl mx-auto px-6 h-full flex flex-col items-center justify-center text-center">

                {/* Badges */}
                <div
                    className="flex flex-wrap gap-2 justify-center mb-7"
                    style={{
                        opacity: visible ? 1 : 0,
                        transform: visible ? "translateY(0)" : "translateY(20px)",
                        transition: "opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s",
                    }}
                >
                    {badges.map((badge) => (
                        <span
                            key={badge}
                            className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#7ecfb0] border border-[#7ecfb0]/40 bg-[#7ecfb0]/10 px-3 py-1 rounded-full"
                        >
                            {badge}
                        </span>
                    ))}
                </div>

                {/* Headline */}
                <div
                    style={{
                        opacity: visible ? 1 : 0,
                        transform: visible ? "translateY(0)" : "translateY(24px)",
                        transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
                    }}
                >
                    <h1 className="text-[48px] md:text-[68px] lg:text-[76px] font-extrabold leading-[1.05] tracking-tight text-white">
                        Civic Responsibility{" "}
                        <span className="text-[#7ecfb0] relative inline-block">
                            Simplified.
                            <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-[#7ecfb0]/40 rounded-full" />
                        </span>
                    </h1>
                </div>

                {/* Description */}
                <div
                    style={{
                        opacity: visible ? 1 : 0,
                        transform: visible ? "translateY(0)" : "translateY(24px)",
                        transition: "opacity 0.7s ease 0.35s, transform 0.7s ease 0.35s",
                    }}
                >
                    <p className="mt-5 text-[17px] md:text-[19px] text-white/75 max-w-2xl leading-relaxed">
                        Modern water management infrastructure for forward-thinking
                        municipalities. Report issues, track flow metrics, and ensure
                        sustainability for every citizen — all in one platform.
                    </p>
                </div>

                {/* Feature Pills */}
                <div
                    className="flex flex-wrap gap-3 mt-6 justify-center"
                    style={{
                        opacity: visible ? 1 : 0,
                        transform: visible ? "translateY(0)" : "translateY(20px)",
                        transition: "opacity 0.7s ease 0.45s, transform 0.7s ease 0.45s",
                    }}
                >
                    {[
                        { icon: Activity, label: "Real-time Flow Monitoring" },
                        { icon: TriangleAlert, label: "Instant Leak Alerts" },
                        { icon: Sparkles, label: "Civic Analytics Dashboard" },
                        { icon: Timer, label: "Fast Response Routing" },
                    ].map((item) => (
                        <span
                            key={item.label}
                            className="text-[13px] text-white/80 bg-white/10 border border-white/15 px-4 py-1.5 rounded-full backdrop-blur-sm inline-flex items-center gap-2"
                        >
                            <item.icon className="h-4 w-4 text-[#7ecfb0]" />
                            {item.label}
                        </span>
                    ))}
                </div>

                {/* CTA Buttons */}
                <div
                    className="flex flex-wrap gap-4 mt-8 justify-center pb-15"
                    style={{
                        opacity: visible ? 1 : 0,
                        transform: visible ? "translateY(0)" : "translateY(20px)",
                        transition: "opacity 0.7s ease 0.55s, transform 0.7s ease 0.55s",
                    }}
                >
                    <button className="group bg-[#7ecfb0] text-[#0a1f1b] text-[15px] font-bold px-8 py-3.5 rounded-md flex items-center gap-2 hover:bg-[#6bbf9e] transition-all duration-200 shadow-lg shadow-[#7ecfb0]/20">
                        <span className="w-2 h-2 rounded-full bg-[#26413c] inline-block group-hover:scale-125 transition-transform" />
                        Report a Problem
                    </button>
                    <button className="bg-white/10 backdrop-blur-sm border border-white/25 text-white text-[15px] font-semibold px-8 py-3.5 rounded-md hover:bg-white/20 transition-all duration-200">
                        Explore Platform →
                    </button>
                </div>

                {/* Info Stack */}
                <div
                    className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-4 w-full"
                    style={{
                        opacity: visible ? 1 : 0,
                        transform: visible ? "translateY(0)" : "translateY(20px)",
                        transition: "opacity 0.7s ease 0.65s, transform 0.7s ease 0.65s",
                    }}
                >

                </div>
            </div>

            {/* Slide Indicators */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
                {bgImages.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        aria-label={`Slide ${i + 1}`}
                        className="p-0 bg-transparent border-none cursor-pointer"
                    >
                        <span
                            className={`block rounded-full transition-all duration-500 ${i === current
                                ? "w-10 h-[3px] bg-[#7ecfb0]"
                                : "w-[3px] h-[3px] bg-white/40 hover:bg-white/70"
                                }`}
                        />
                    </button>
                ))}
            </div>

            {/* Scroll hint */}
            <div
                className="absolute bottom-8 right-8 z-20 flex flex-col items-center gap-2"
                style={{
                    opacity: visible ? 1 : 0,
                    transition: "opacity 0.7s ease 1s",
                }}
            >
                <span
                    className="text-[11px] text-white/40 uppercase tracking-[0.2em]"
                    style={{ writingMode: "vertical-rl" }}
                >
                    Scroll
                </span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
            </div>
        </section>
    );
}