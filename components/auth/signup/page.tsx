"use client";

import Image from "next/image";
import Link from "next/link";

const inputClassName =
    "w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#26413c] focus:outline-none focus:ring-2 focus:ring-[#26413c]/30";

export default function SignUpPage() {
    return (
        <section className="min-h-screen -mt-15 grid md:grid-cols-2">
            {/* Left side (form) */}
            <div className="flex items-center justify-center bg-[#f4f6f3] px-6 py-10 pt-20 ">
                <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">
                    <p className="text-xs font-semibold text-[#26413c] tracking-wide mb-2">
                        CITIZEN PORTAL ACCESS
                    </p>

                    <h2 className="text-3xl font-bold text-gray-900 mb-2">
                        Create Account
                    </h2>

                    <p className="text-gray-500 text-sm mb-6">
                        Join our mission to build a more sustainable city.
                    </p>

                    <form className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                                className={inputClassName}
                                type="text"
                                placeholder="Full Name"
                                autoComplete="name"
                            />
                            <input
                                className={inputClassName}
                                type="email"
                                placeholder="Email Address"
                                autoComplete="email"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                                className={inputClassName}
                                type="tel"
                                placeholder="Phone Number"
                                autoComplete="tel"
                            />
                            <input
                                className={inputClassName}
                                type="password"
                                placeholder="Password"
                                autoComplete="new-password"
                            />
                        </div>

                        <label className="flex items-start gap-2 text-sm text-gray-500">
                            <input type="checkbox" className="mt-1 h-4 w-4" />
                            I agree to the Terms & Privacy Policy
                        </label>

                        <button
                            type="submit"
                            className="w-full bg-[#26413c] text-white py-3 rounded-md hover:bg-[#1e3330] transition"
                        >
                            CREATE ACCOUNT
                        </button>
                    </form>

                    <p className="text-sm text-center mt-4 text-gray-500">
                        Already have an account?{" "}
                        <Link
                            href="/auth/login"
                            className="text-[#26413c] font-semibold hover:underline"
                        >
                            Log in
                        </Link>
                    </p>
                </div>
            </div>

            {/* Right side (image) */}
            <div className="relative hidden md:block">
                <Image src="/hero2.jpg" alt="city" fill className="object-cover" />
                <div className="absolute inset-0 bg-[#26413c]/80" />
                <div className="absolute inset-0 flex flex-col justify-center px-12 text-white">
                    <p className="text-lg leading-relaxed max-w-md">
                        "Your platform can transform how residents connect with local
                        services. Real-time access builds trust and momentum."
                    </p>

                    <div className="mt-6">
                        <p className="font-semibold">Ayush Prajapati</p>
                        <p className="text-sm text-gray-300">Founder, Studenote</p>
                    </div>

                    <div className="flex gap-10 mt-10">
                        <div>
                            <p className="text-2xl font-bold">1.2M+</p>
                            <p className="text-sm text-gray-300">Users</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold">30%</p>
                            <p className="text-sm text-gray-300">Growth</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}