import React from "react";
import AuthTestimonial from "@/components/auth/AuthTestimonial";
import SignupForm from "@/components/auth/SignupForm";
import InfrastructureFooter from "@/components/layout/InfrastructureFooter";
import Link from "next/link";

const SignupPage = () => {
  return (
    <div className="bg-surface font-body text-on-surface min-h-screen flex flex-col">
      {/* Refined Navigation Header */}
      <header className="w-full bg-surface py-6 px-8 border-b border-outline-variant/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center transition-all duration-300">
          <Link
            href="/"
            className="text-2xl font-black tracking-tighter text-primary font-headline"
          >
            HydroCivic
          </Link>
          <div className="hidden md:flex gap-10 items-center">
            <Link
              className="font-headline tracking-tighter text-xs font-black uppercase text-on-surface/60 hover:text-primary transition-all duration-300"
              href="#"
            >
              Solutions
            </Link>
            <Link
              className="font-headline tracking-tighter text-xs font-black uppercase text-on-surface/60 hover:text-primary transition-all duration-300"
              href="#"
            >
              Infrastructure
            </Link>
            <div className="h-4 w-px bg-outline-variant/30"></div>
            <Link
              className="font-headline tracking-tighter text-xs font-black uppercase text-primary hover:opacity-80 transition-all duration-300"
              href="/"
            >
              Login
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-grow flex flex-col lg:flex-row">
        {/* Left Side: Sign Up Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 lg:px-20 lg:py-24 bg-surface">
          <div className="w-full max-w-xl">
            <div className="mb-12">
              <span className="font-label text-[10px] font-black tracking-[0.3em] uppercase text-primary mb-3 block leading-none">
                Citizen Portal Access
              </span>
              <h1 className="text-4xl md:text-5xl font-headline font-black tracking-tighter text-on-surface mb-4 leading-none uppercase">
                Create Account
              </h1>
              <p className="text-on-surface-variant font-body text-sm leading-relaxed max-w-md">
                Join our mission to build a sustainable, water-secure future for
                our community. Access real-time data and impact tracking.
              </p>
            </div>

            <div className="bg-surface-container-lowest rounded-3xl p-8 md:p-12 shadow-2xl shadow-surface-dim/30 border border-outline-variant/20 relative overflow-hidden group transition-all duration-500">
              {/* Subtle background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/5 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110"></div>
              <SignupForm />
            </div>

            {/* Compliance Icons */}
            <div className="mt-12 flex flex-wrap gap-x-10 gap-y-6 justify-center lg:justify-start opacity-70">
              <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.2em] text-outline font-headline">
                <span
                  className="material-symbols-outlined text-lg text-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  verified
                </span>
                Secure Encryption
              </div>
              <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.2em] text-outline font-headline">
                <span className="material-symbols-outlined text-lg text-primary">
                  gavel
                </span>
                GDPR Compliant
              </div>
              <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.2em] text-outline font-headline">
                <span className="material-symbols-outlined text-lg text-primary">
                  cloud_done
                </span>
                99.9% Uptime SLA
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Visual Content & Testimonial */}
        <AuthTestimonial />
      </main>

      {/* Municipal Infrastructure Footer */}
      <InfrastructureFooter />
    </div>
  );
};

export default SignupPage;
