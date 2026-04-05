import React from "react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      {/* TopNavBar */}
      <header className="w-full top-0 sticky z-50 bg-[#fbf9f8] dark:bg-stone-950 font-headline tracking-tight border-b border-[#f5f3f3] dark:border-stone-900">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-12">
            <span className="text-2xl font-black tracking-tighter text-[#1e6d1e] dark:text-[#5fad56]">
              HydroCivic
            </span>
            <nav className="hidden lg:flex gap-8 text-sm font-semibold uppercase tracking-tight">
              <a
                className="text-[#1e6d1e] dark:text-[#5fad56] border-b-2 border-[#1e6d1e] transition-colors duration-300"
                href="#"
              >
                Solutions
              </a>
              <a
                className="text-stone-600 dark:text-stone-400 hover:text-[#1e6d1e] transition-colors duration-300"
                href="#"
              >
                Infrastructure
              </a>
              <a
                className="text-stone-600 dark:text-stone-400 hover:text-[#1e6d1e] transition-colors duration-300"
                href="#"
              >
                Environmental
              </a>
              <a
                className="text-stone-600 dark:text-stone-400 hover:text-[#1e6d1e] transition-colors duration-300"
                href="#"
              >
                Resources
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="px-5 py-2 text-sm font-bold text-stone-600 dark:text-stone-400 hover:text-[#1e6d1e] transition-all active:opacity-80 scale-95 uppercase"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-primary text-on-primary px-6 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:opacity-90 transition-all active:opacity-80 scale-95 uppercase"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative w-full overflow-hidden bg-surface-container-low py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 z-10">
              <h1 className="text-5xl md:text-7xl font-extrabold text-on-surface tracking-tighter leading-none mb-6 font-headline">
                Civic Responsibility <span className="text-primary">Simplified.</span>
              </h1>
              <p className="text-lg md:text-xl text-on-surface-variant max-w-xl mb-10 leading-relaxed font-body">
                Modern water management infrastructure for forward-thinking
                municipalities. Report issues, track flow metrics, and ensure
                sustainability for every citizen.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/report"
                  className="flex items-center justify-center gap-2 bg-primary text-on-primary px-10 py-5 rounded-xl text-lg font-bold shadow-sm hover:opacity-95 transition-all"
                >
                  <span className="material-symbols-outlined">report</span>
                  Report a Problem
                </Link>
                <Link
                  href="/dashboard"
                  className="flex items-center justify-center gap-2 bg-secondary-container text-on-secondary-container px-10 py-5 rounded-xl text-lg font-bold hover:bg-opacity-80 transition-all"
                >
                  Check Dashboard
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 relative">
              <div className="aspect-square rounded-full bg-primary-container/20 absolute -top-12 -right-12 w-96 h-96 blur-3xl"></div>
              <div className="relative rounded-xl overflow-hidden shadow-2xl">
                <img
                  alt="Modern water treatment facility"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmTXUP5cz4hGbv4_-ZMlFC6PuGIoTV7vc-1JbtJVHtuEvOyiMtgCArSvBXLzITlJryBApW77DoxGJLqPhzOV1wsxNUsVG2DFf7GH_PAW1jCQ8HW58WmL9zaWsHrjTb9T9KpSQG1h5jrZcn5xVydhr6cSBTiUWnnuiV0KPTDCNkpTzw4-SHvXxo2sRku4evtItNf3WC1Hg8Ozm-aCm0t9yX-RRKEtxEmpbEn5g3jCgKQfBueYp5IKqAd7wVFkl68XtMqlYr4g4Vh6U"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Impact Section */}
        <section className="py-24 bg-surface-container-lowest border-y border-outline-variant/30">
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-primary font-bold uppercase tracking-widest text-xs font-label">
                  Our Impact
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-on-surface tracking-tight mt-2 mb-6 font-headline">
                  Quantifiable results for healthier cities.
                </h2>
                <p className="text-on-surface-variant text-lg mb-10 leading-relaxed font-body">
                  We provide the analytical backbone for modern water security,
                  helping municipalities reduce waste and react faster to
                  infrastructure failures.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-6 bg-surface-container-low rounded-2xl border-l-4 border-primary">
                    <div className="text-3xl font-black text-on-surface mb-1 font-headline">
                      1.2B+
                    </div>
                    <div className="text-sm font-bold text-outline uppercase tracking-wider font-label">
                      Gallons Saved
                    </div>
                    <p className="text-xs text-on-surface-variant mt-2 font-body">
                      Prevented through early leak detection and smart routing.
                    </p>
                  </div>
                  <div className="p-6 bg-surface-container-low rounded-2xl border-l-4 border-primary">
                    <div className="text-3xl font-black text-on-surface mb-1 font-headline">
                      128
                    </div>
                    <div className="text-sm font-bold text-outline uppercase tracking-wider font-label">
                      Cities Served
                    </div>
                    <p className="text-xs text-on-surface-variant mt-2 font-body">
                      Active municipal partnerships across North America.
                    </p>
                  </div>
                  <div className="p-6 bg-surface-container-low rounded-2xl border-l-4 border-secondary">
                    <div className="text-3xl font-black text-on-surface mb-1 font-headline">
                      15m
                    </div>
                    <div className="text-sm font-bold text-outline uppercase tracking-wider font-label">
                      Response Time
                    </div>
                    <p className="text-xs text-on-surface-variant mt-2 font-body">
                      Average time from citizen report to technician dispatch.
                    </p>
                  </div>
                  <div className="p-6 bg-surface-container-low rounded-2xl border-l-4 border-secondary">
                    <div className="text-3xl font-black text-on-surface mb-1 font-headline">
                      99.9%
                    </div>
                    <div className="text-sm font-bold text-outline uppercase tracking-wider font-label">
                      System Uptime
                    </div>
                    <p className="text-xs text-on-surface-variant mt-2 font-body">
                      Resilient cloud infrastructure for 24/7 monitoring.
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl group-hover:bg-primary/20 transition-all"></div>
                <img
                  alt="Data visualization dashboard"
                  className="relative rounded-2xl shadow-xl w-full"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuANkZhHUCZyqFqHknUBc2F_iqt0zy-xzK83QXMVOR93p9N52lWyNXG1uoIQR8Ak2YxH_Z784dfbzo7EnELToDh9G0O07xCpfhlii-zw60KojTTU7avxlczgWqf4gjowzbPK1mWGkSbUgkHrzEkWQ8Gn8Jcv-A5aaXWJz6r8Zxk2kgpWf8umyyilW95940AQyrmQ3dqco72VAmOfbsBTFoQdxlw_4TFVg-7ozTuw-DewS724ynnNm3dkzU3GDgCQT3Bjt3Fe3THHIgA"
                />
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16">
              <span className="text-primary font-bold uppercase tracking-widest text-xs font-label">
                Community Engagement
              </span>
              <h2 className="text-4xl font-bold text-on-surface tracking-tight mt-2 font-headline">
                How It Works
              </h2>
              <p className="text-on-surface-variant mt-4 max-w-2xl mx-auto font-body">
                Ensuring water security is a collaborative effort. Follow these
                simple steps to help maintain our city's infrastructure.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              {/* Step 1 */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 rounded-2xl bg-primary-container/30 flex items-center justify-center mb-6 group-hover:bg-primary-container transition-colors duration-300">
                  <span
                    className="material-symbols-outlined text-4xl text-primary"
                    style={{ fontVariationSettings: "'wght' 600" }}
                  >
                    photo_camera
                  </span>
                </div>
                <div className="absolute hidden md:block top-10 left-[33%] w-[15%] border-t-2 border-dashed border-outline-variant"></div>
                <h3 className="text-xl font-bold text-on-surface mb-3 font-headline">
                  1. Capture
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed font-body">
                  Identify a potential issue like a leak or blockage and take a
                  clear photo through the app.
                </p>
              </div>
              {/* Step 2 */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 rounded-2xl bg-primary-container/30 flex items-center justify-center mb-6 group-hover:bg-primary-container transition-colors duration-300">
                  <span
                    className="material-symbols-outlined text-4xl text-primary"
                    style={{ fontVariationSettings: "'wght' 600" }}
                  >
                    location_on
                  </span>
                </div>
                <div className="absolute hidden md:block top-10 right-[18%] w-[15%] border-t-2 border-dashed border-outline-variant"></div>
                <h3 className="text-xl font-bold text-on-surface mb-3 font-headline">
                  2. Locate
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed font-body">
                  The app automatically detects your location. Pin the exact
                  spot on the map for our technicians.
                </p>
              </div>
              {/* Step 3 */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 rounded-2xl bg-primary-container/30 flex items-center justify-center mb-6 group-hover:bg-primary-container transition-colors duration-300">
                  <span
                    className="material-symbols-outlined text-4xl text-primary"
                    style={{ fontVariationSettings: "'wght' 600" }}
                  >
                    send
                  </span>
                </div>
                <h3 className="text-xl font-bold text-on-surface mb-3 font-headline">
                  3. Submit
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed font-body">
                  Add any relevant details or urgency levels and submit. We'll
                  handle the rest and keep you updated.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Reports Section - Bento Grid */}
        <section className="py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div>
                <span className="text-primary font-bold uppercase tracking-widest text-xs font-label">
                  Real-Time Data
                </span>
                <h2 className="text-4xl font-bold text-on-surface tracking-tight mt-2 font-headline">
                  Recent Reports
                </h2>
              </div>
              <a
                className="text-primary font-bold flex items-center gap-2 hover:underline font-body"
                href="#"
              >
                View full archive{" "}
                <span className="material-symbols-outlined text-lg">
                  arrow_forward
                </span>
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {/* Featured Report Card (Large) */}
              <div className="md:col-span-2 md:row-span-2 bg-surface-container-lowest rounded-xl p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group">
                <div className="z-10">
                  <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-label">
                    Critical
                  </span>
                  <h3 className="text-3xl font-bold text-on-surface mt-6 leading-tight font-headline">
                    Main Valve Leakage
                    <br />
                    Central District
                  </h3>
                  <p className="text-on-surface-variant mt-4 max-w-sm font-body">
                    Detected 12 minutes ago by civic sensor node #082. Automated
                    maintenance ticket dispatched to Unit 4.
                  </p>
                </div>
                <div className="mt-12 flex items-center justify-between z-10">
                  <div className="flex -space-x-2">
                    <div className="w-10 h-10 rounded-full border-2 border-surface-container-lowest bg-surface-variant flex items-center justify-center text-xs font-bold font-body">
                      JD
                    </div>
                    <div className="w-10 h-10 rounded-full border-2 border-surface-container-lowest bg-primary-container flex items-center justify-center text-xs font-bold font-body">
                      HM
                    </div>
                  </div>
                  <span className="text-sm font-medium text-outline font-label">
                    Ticket #HC-9821
                  </span>
                </div>
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 group-hover:opacity-20 transition-opacity">
                  <span
                    className="material-symbols-outlined text-[12rem]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    water_damage
                  </span>
                </div>
              </div>
              {/* Regular Cards */}
              <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col justify-between border-b-4 border-primary">
                <div>
                  <span className="text-xs font-bold text-outline uppercase tracking-widest font-label">
                    Active Monitoring
                  </span>
                  <h4 className="text-xl font-bold text-on-surface mt-4 font-headline">
                    Pressure Drop
                  </h4>
                  <p className="text-sm text-on-surface-variant mt-2 leading-relaxed font-body">
                    Eastside Reservoir showing 15% pressure variance.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-primary font-bold text-sm font-body">
                  <span className="material-symbols-outlined text-sm">
                    check_circle
                  </span>{" "}
                  Resolved
                </div>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-outline uppercase tracking-widest font-label">
                    Citizen Report
                  </span>
                  <h4 className="text-xl font-bold text-on-surface mt-4 font-headline">
                    Clogged Drain
                  </h4>
                  <p className="text-sm text-on-surface-variant mt-2 leading-relaxed font-body">
                    Intersection of 5th and Main. High priority for rain
                    forecast.
                  </p>
                </div>
                <div className="mt-6 text-sm font-medium text-on-surface-variant flex items-center gap-2 font-body">
                  <span className="material-symbols-outlined text-sm">
                    schedule
                  </span>{" "}
                  2h ago
                </div>
              </div>
              <div className="md:col-span-2 bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col md:flex-row gap-6 items-center border-l-4 border-secondary">
                <div className="w-full md:w-32 h-20 rounded-lg overflow-hidden bg-surface-variant">
                  <img
                    alt="Water stream"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuANkZhHUCZyqFqHknUBc2F_iqt0zy-xzK83QXMVOR93p9N52lWyNXG1uoIQR8Ak2YxH_Z784dfbzo7EnELToDh9G0O07xCpfhlii-zw60KojTTU7avxlczgWqf4gjowzbPK1mWGkSbUgkHrzEkWQ8Gn8Jcv-A5aaXWJz6r8Zxk2kgpWf8umyyilW95940AQyrmQ3dqco72VAmOfbsBTFoQdxlw_4TFVg-7ozTuw-DewS724ynnNm3dkzU3GDgCQT3Bjt3Fe3THHIgA"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-on-surface font-headline">
                    Purity Scan Complete
                  </h4>
                  <p className="text-sm text-on-surface-variant mt-1 font-body">
                    Zone 7 water quality meets all 2024 environmental safety
                    standards.
                  </p>
                </div>
                <button className="bg-surface-container p-3 rounded-lg hover:bg-surface-variant transition-colors">
                  <span className="material-symbols-outlined">download</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary text-on-primary">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-6 font-headline">
              Ready to upgrade your city's infrastructure?
            </h2>
            <p className="text-xl opacity-90 mb-12 font-body">
              Join 45+ municipalities currently using HydroCivic to manage their
              most precious resource.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-surface text-primary px-10 py-5 rounded-xl text-lg font-bold hover:bg-white transition-all font-body">
                Schedule a Demo
              </button>
              <button className="border-2 border-white/30 text-white px-10 py-5 rounded-xl text-lg font-bold hover:bg-white/10 transition-all font-body">
                Contact Sales
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Professional Multi-column Footer */}
      <footer className="w-full bg-[#1b1c1c] dark:bg-black font-body text-sm leading-relaxed mt-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 py-16 max-w-7xl mx-auto">
          {/* Brand Column */}
          <div className="flex flex-col gap-6 opacity-90 hover:opacity-100 transition-all">
            <span className="text-xl font-bold text-white font-headline">
              HydroCivic
            </span>
            <p className="text-stone-400 font-body">
              Pioneering sustainable water management systems for the world's
              most innovative cities. Precise, accessible, and community-driven.
            </p>
            <div className="flex gap-4">
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                <span className="material-symbols-outlined">public</span>
              </a>
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                <span className="material-symbols-outlined">analytics</span>
              </a>
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                <span className="material-symbols-outlined">mail</span>
              </a>
            </div>
          </div>
          {/* Company Column */}
          <div className="flex flex-col gap-6">
            <h4 className="font-bold text-white uppercase tracking-widest text-xs font-label">
              Company
            </h4>
            <nav className="flex flex-col gap-3 font-body">
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                About Us
              </a>
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                Our Mission
              </a>
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                Careers
              </a>
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                Annual Report
              </a>
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                Press Kit
              </a>
            </nav>
          </div>
          {/* Support & Community Column */}
          <div className="flex flex-col gap-6">
            <h4 className="font-bold text-white uppercase tracking-widest text-xs font-label">
              Community
            </h4>
            <nav className="flex flex-col gap-3 font-body">
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                Citizen Reporting
              </a>
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                Help Center
              </a>
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                Contact Council
              </a>
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                Public Safety
              </a>
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                Local Events
              </a>
            </nav>
          </div>
          {/* Legal Column */}
          <div className="flex flex-col gap-6">
            <h4 className="font-bold text-white uppercase tracking-widest text-xs font-label">
              Legal
            </h4>
            <nav className="flex flex-col gap-3 font-body">
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                Privacy Policy
              </a>
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                Terms of Service
              </a>
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                Accessibility
              </a>
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                Cookie Policy
              </a>
              <a
                className="text-stone-400 hover:text-[#5fad56] transition-colors"
                href="#"
              >
                Ethical Sourcing
              </a>
            </nav>
          </div>
        </div>
        {/* Bottom Bar */}
        <div className="border-t border-stone-800/50 py-8 px-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-500 font-medium font-body">
            <p>
              © 2024 HydroCivic Infrastructure & Water Management. All rights
              reserved.
            </p>
            <div className="flex gap-8">
              <span>Precision. Sustainability. Responsibility.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
