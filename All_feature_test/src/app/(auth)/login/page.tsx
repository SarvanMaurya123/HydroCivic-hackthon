import React from "react";
import LoginForm from "@/components/auth/LoginForm";
import Link from "next/link";

const LoginPage = () => {
  return (
    <div className="bg-surface font-body text-on-surface min-h-screen flex flex-col">
      {/* Transactional TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-surface/95 backdrop-blur-md flex justify-between items-center px-8 py-5 border-b border-outline-variant/20 transition-all duration-300">
        <Link
          href="/"
          className="text-2xl font-black tracking-tighter text-on-surface font-headline uppercase"
        >
          CivicWater
        </Link>
        <div className="hidden md:flex items-center gap-10">
          <Link
            className="text-[10px] font-black uppercase tracking-widest text-on-surface/60 hover:text-primary transition-all font-headline"
            href="#"
          >
            Solutions
          </Link>
          <Link
            className="text-[10px] font-black uppercase tracking-widest text-on-surface/60 hover:text-primary transition-all font-headline"
            href="#"
          >
            Infrastructure
          </Link>
          <Link
            className="bg-primary text-white border border-primary px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:opacity-90 shadow-lg shadow-primary/20 transition-all font-headline"
            href="/signup"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      <main className="flex-grow pt-16 flex flex-col md:flex-row">
        {/* Left Side: Form Section */}
        <section className="w-full md:w-1/2 flex items-center justify-center px-8 py-16 md:p-24 lg:p-32 bg-surface">
          <div className="w-full max-w-lg space-y-12">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-lg font-headline">
                Management Portal
              </span>
              <h1 className="text-5xl font-black tracking-tighter text-on-surface font-headline uppercase leading-none">
                Login
              </h1>
              <p className="text-on-surface-variant text-sm font-body leading-relaxed max-w-sm">
                Welcome back to CivicWater. Securely manage infrastructure miles
                at your fingertips.
              </p>
            </div>
            {/* Form Component */}
            <div className="bg-surface-container-lowest rounded-3xl p-10 shadow-2xl shadow-surface-dim/30 border border-outline-variant/10 relative overflow-hidden group transition-all duration-500">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/5 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110"></div>
              <LoginForm />
            </div>
          </div>
        </section>

        {/* Right Side: Imagery Section */}
        <section className="hidden md:flex w-1/2 relative bg-surface-container-low overflow-hidden h-[calc(100vh-64px)] sticky top-16 items-center justify-center">
          <div className="absolute inset-0 bg-primary/20 mix-blend-multiply z-10 transition-opacity"></div>
          <img
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-80"
            alt="Modern water infrastructure at dawn"
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad11?q=80&w=1000&auto=format&fit=crop"
          />
          {/* Atmosphere & Haze Effect */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-15"></div>

          {/* Overlay Content */}
          <div className="absolute bottom-16 left-16 right-16 z-30 text-white space-y-6">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-[10px] font-black uppercase tracking-[0.2em] font-headline">
              Infrastructure Modernization
            </div>
            <h2 className="text-4xl font-black tracking-tighter font-headline uppercase leading-none max-w-lg">
              Securing the future <br /> of civic networks.
            </h2>
            <p className="text-white/70 max-w-md font-body text-sm leading-relaxed">
              Every login helps manage miles of infrastructure that delivers
              essential resources to your community. Built on technical
              precision.
            </p>
          </div>
        </section>
      </main>

      {/* Transactional Footer */}
      <footer className="bg-surface border-t border-outline-variant/20 py-10 px-8 w-full flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto font-headline text-[10px] font-black tracking-widest uppercase">
        <div className="text-xl font-black text-on-surface mb-6 md:mb-0 transition-opacity hover:opacity-75">
          CivicWater
        </div>
        <div className="flex flex-col md:flex-row gap-8 items-center text-on-surface-variant">
          <Link
            className="hover:text-primary transition-all underline decoration-2 underline-offset-4 decoration-primary/20"
            href="#"
          >
            Privacy Policy
          </Link>
          <Link
            className="hover:text-primary transition-all underline decoration-2 underline-offset-4 decoration-primary/20"
            href="#"
          >
            Terms of Service
          </Link>
          <Link
            className="hover:text-primary transition-all underline decoration-2 underline-offset-4 decoration-primary/20"
            href="#"
          >
            Contact Support
          </Link>
        </div>
        <div className="mt-8 md:mt-0 text-outline normal-case font-body font-bold text-[9px] opacity-60">
          © 2026 Civic Infrastructure & Water Management.
        </div>
      </footer>
    </div>
  );
};

export default LoginPage;
