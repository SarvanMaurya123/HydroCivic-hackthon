"use client";

import Image from "next/image";

export default function OurImpact() {
    return (
        <section className="relative overflow-hidden py-20 bg-[#f2f5f0]">
            <div className="pointer-events-none absolute -top-32 -right-40 h-[420px] w-[420px] rounded-full bg-[#a3c4bc]/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-36 -left-40 h-[420px] w-[420px] rounded-full bg-[#d7e2cf]/40 blur-3xl" />

            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">

                {/* 🔹 LEFT SIDE */}
                <div className="relative">
                    <div className="inline-flex items-center gap-3 rounded-full border border-[#26413c]/20 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#26413c]">
                        <span className="h-2 w-2 rounded-full bg-[#26413c]" />
                        Our Impact
                    </div>

                    <h2 className="mt-6 text-4xl md:text-5xl font-black text-gray-900 leading-tight">
                        Quantifiable results for healthier cities.
                    </h2>

                    <p className="text-gray-600 mt-4 mb-8 max-w-lg text-lg">
                        We provide the analytical backbone for modern infrastructure,
                        helping municipalities reduce waste and respond faster.
                    </p>

                    {/* 🔥 Stats Grid (2x2) */}
                    <div className="grid grid-cols-2 gap-5">

                        <div className="relative overflow-hidden bg-white p-5 rounded-2xl shadow-sm border border-[#26413c]/10">
                            <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#26413c] to-[#5c7a72]" />
                            <h3 className="text-2xl font-bold text-gray-900">1.2B+</h3>
                            <p className="text-sm text-gray-500 mt-1">Gallons Saved</p>
                        </div>

                        <div className="relative overflow-hidden bg-white p-5 rounded-2xl shadow-sm border border-[#26413c]/10">
                            <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#26413c] to-[#5c7a72]" />
                            <h3 className="text-2xl font-bold text-gray-900">128</h3>
                            <p className="text-sm text-gray-500 mt-1">Cities Served</p>
                        </div>

                        <div className="relative overflow-hidden bg-white p-5 rounded-2xl shadow-sm border border-[#26413c]/10">
                            <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#26413c] to-[#5c7a72]" />
                            <h3 className="text-2xl font-bold text-gray-900">15m</h3>
                            <p className="text-sm text-gray-500 mt-1">Response Time</p>
                        </div>

                        <div className="relative overflow-hidden bg-white p-5 rounded-2xl shadow-sm border border-[#26413c]/10">
                            <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#26413c] to-[#5c7a72]" />
                            <h3 className="text-2xl font-bold text-gray-900">99.9%</h3>
                            <p className="text-sm text-gray-500 mt-1">System Uptime</p>
                        </div>

                    </div>
                </div>

                {/* 🔥 RIGHT SIDE IMAGE */}
                <div className="relative w-full h-[420px] md:h-[520px]">
                    <div className="absolute inset-0 -rotate-2 rounded-[28px] bg-gradient-to-br from-[#26413c] via-[#4f6f67] to-[#9fb69f]" />
                    <div className="absolute inset-1 rounded-[24px] bg-[#f2f5f0]" />
                    <div className="relative h-full w-full rounded-[22px] overflow-hidden shadow-xl">
                        <Image
                            src="/impact.jpg"
                            alt="Water Impact"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}