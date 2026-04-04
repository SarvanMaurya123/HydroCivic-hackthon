"use client";

import Link from "next/link";
import { Globe, BarChart2, Mail } from "lucide-react";

const footerLinks = [
    {
        heading: "Company",
        links: [
            { label: "About Us", href: "/about" },
            { label: "Our Mission", href: "/mission" },
            { label: "Careers", href: "/careers" },
            { label: "Annual Report", href: "/annual-report" },
            { label: "Press Kit", href: "/press-kit" },
        ],
    },
    {
        heading: "Community",
        links: [
            { label: "Citizen Reporting", href: "/citizen-reporting" },
            { label: "Help Center", href: "/help" },
            { label: "Contact Council", href: "/contact" },
            { label: "Public Safety", href: "/public-safety" },
            { label: "Local Events", href: "/events" },
        ],
    },
    {
        heading: "Legal",
        links: [
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Terms of Service", href: "/terms" },
            { label: "Accessibility", href: "/accessibility" },
            { label: "Cookie Policy", href: "/cookies" },
            { label: "Ethical Sourcing", href: "/ethical-sourcing" },
        ],
    },
];

export default function Footer() {
    return (
        <footer className="bg-[#26413c]">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-6 py-14">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                    {/* Brand Column */}
                    <div className="flex flex-col gap-5">
                        <Link href="/" className="text-[18px] font-bold text-white no-underline tracking-tight">
                            HydroCivic
                        </Link>
                        <p className="text-[14px] text-[#a8c5bf] leading-relaxed">
                            Pioneering sustainable water management systems for the world&apos;s most innovative cities. Precise, accessible, and community-driven.
                        </p>
                        {/* Social Icons */}
                        <div className="flex items-center gap-4 mt-1">
                            <a href="#" aria-label="Website" className="text-[#a8c5bf] hover:text-white transition-colors">
                                <Globe size={18} />
                            </a>
                            <a href="#" aria-label="Analytics" className="text-[#a8c5bf] hover:text-white transition-colors">
                                <BarChart2 size={18} />
                            </a>
                            <a href="#" aria-label="Email" className="text-[#a8c5bf] hover:text-white transition-colors">
                                <Mail size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Link Columns */}
                    {footerLinks.map((col) => (
                        <div key={col.heading} className="flex flex-col gap-4">
                            <h4 className="text-[11px] font-semibold text-white tracking-[0.12em] uppercase">
                                {col.heading}
                            </h4>
                            <ul className="flex flex-col gap-3 list-none p-0 m-0">
                                {col.links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-[14px] text-[#a8c5bf] no-underline hover:text-white transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-[#2e524c]">
                <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
                    <p className="text-[12px] text-[#7a9e99]">
                        © 2024 HydroCivic Infrastructure &amp; Water Management. All rights reserved.
                    </p>
                    <p className="text-[12px] text-[#7a9e99] tracking-wide">
                        Precision. Sustainability. Responsibility.
                    </p>
                </div>
            </div>
        </footer>
    );
}