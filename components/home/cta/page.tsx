export default function CallToAction() {
    return (
        <section className="relative overflow-hidden bg-[#1f6a22] py-20">
            <div className="pointer-events-none absolute -top-24 left-[-120px] h-[280px] w-[280px] rounded-full bg-[#2e7c31]/40 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 right-[-140px] h-[320px] w-[320px] rounded-full bg-[#3a8c3e]/35 blur-3xl" />

            <div className="mx-auto max-w-4xl px-6 text-center">
                <h2 className="text-3xl font-extrabold text-white md:text-4xl">
                    Ready to upgrade your city&#39;s infrastructure?
                </h2>
                <p className="mt-4 text-sm text-white/70 md:text-base">
                    Join 45+ municipalities currently using HydroCivic to manage
                    their most precious resource.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    <button className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#1f6a22] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#f4f7f4]">
                        Schedule a Demo
                    </button>
                    <button className="rounded-lg border border-white/30 bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10">
                        Contact Sales
                    </button>
                </div>
            </div>
        </section>
    );
}
