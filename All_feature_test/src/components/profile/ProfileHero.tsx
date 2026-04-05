import React from "react";

const ProfileHero = () => {
  return (
    <section className="flex flex-col items-center text-center space-y-6">
      <div className="relative">
        <div className="w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-surface-container-lowest shadow-2xl shadow-on-surface/5">
          <img
            alt="Profile avatar"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAx1qZ8awYJv8UwwVJQY9Lnn_SA61HXR8ClaQFKV-mpp7BwJk8Vr6CWOZbRxXf2dfsbeKnG_ajj7Cn8AwXuIf_k4VgD01u6NJIHzOq6YvMjNHGEkWmlQlVZFbLejVkun6pHfZM1Kw-_fQOIeu-EFJSMuWinpA-rHdhZyKBMDj5zL5jWM_dB4wUkoUrDVGNOpsQIUa_dQ7AZ_x07pvCdjgJi3S2h39cfQ1dF0_hoqRAMKKkuGPLmN0HWJnyiEq5ET7Kt67ajhXRl54g"
          />
        </div>
        <div className="absolute bottom-1 right-1 bg-primary text-white p-2 rounded-full shadow-lg border-2 border-surface flex items-center justify-center">
          <span
            className="material-symbols-outlined text-xs"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            verified
          </span>
        </div>
      </div>
      <div className="space-y-1">
        <h1 className="text-3xl font-black font-headline tracking-tighter text-on-surface uppercase leading-none">
          Alex Thompson
        </h1>
        <div className="flex items-center justify-center space-x-2 text-on-surface-variant font-black uppercase tracking-widest text-[10px] font-headline">
          <span className="material-symbols-outlined text-sm text-primary">
            location_on
          </span>
          <span>River North District</span>
        </div>
      </div>
    </section>
  );
};

export default ProfileHero;
