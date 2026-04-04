"use client";

import Image from "next/image";
import Link from "next/link";

const inputClassName =
    "w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#26413c] focus:outline-none focus:ring-2 focus:ring-[#26413c]/30";

export default function LoginPage() {
    return (
        <section className="min-h-screen -mt-15 grid md:grid-cols-2">
            {/* Left side (form) */}
            <div className="flex items-center justify-center bg-[#f4f6f3] px-6 py-10 pt-20 ">
                <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">
                    <p className="text-xs font-semibold text-[#26413c] tracking-wide mb-2">
                        CITIZEN PORTAL ACCESS
                    </p>

                    <h2 className="text-3xl font-bold text-gray-900 mb-2">
                        Welcome Back
                    </h2>

                    <p className="text-gray-500 text-sm mb-6">
                        Sign in to monitor updates and manage your civic requests.
                    </p>

                    <form className="space-y-4">
                        <input
                            className={inputClassName}
                            type="email"
                            placeholder="Email Address"
                            autoComplete="email"
                        />
                        <input
                            className={inputClassName}
                            type="password"
                            placeholder="Password"
                            autoComplete="current-password"
                        />

                        <div className="flex items-center justify-between text-sm text-gray-500">
                            <label className="flex items-center gap-2">
                                <input type="checkbox" className="h-4 w-4" />
                                Remember me
                            </label>
                            <span className="text-[#26413c] font-semibold">
                                Forgot password?
                            </span>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#26413c] text-white py-3 rounded-md hover:bg-[#1e3330] transition"
                        >
                            LOG IN
                        </button>
                    </form>

                    <p className="text-sm text-center mt-4 text-gray-500">
                        New here?{" "}
                        <Link
                            href="/auth/signup"
                            className="text-[#26413c] font-semibold hover:underline"
                        >
                            Create an account
                        </Link>
                    </p>
                </div>
            </div>

            {/* Right side (image) */}
            <div className="relative hidden md:block">
                <Image src="/hero1.jpg" alt="city" fill className="object-cover" />
                <div className="absolute inset-0 bg-[#26413c]/80" />
                <div className="absolute inset-0 flex flex-col justify-center px-12 text-white">
                    <p className="text-lg leading-relaxed max-w-md">
                        "Clear, trusted communication gives communities the power to act
                        together and solve real problems."
                    </p>

                    <div className="mt-6">
                        <p className="font-semibold">Aarav Singh</p>
                        <p className="text-sm text-gray-300">Civic Program Lead</p>
                    </div>

                    <div className="flex gap-10 mt-10">
                        <div>
                            <p className="text-2xl font-bold">24k+</p>
                            <p className="text-sm text-gray-300">Active Reports</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold">98%</p>
                            <p className="text-sm text-gray-300">Resolution Rate</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
