import React from "react";

const AuthTestimonial = () => {
  return (
    <div className="hidden lg:block lg:w-1/2 relative overflow-hidden h-screen sticky top-0">
      <img
        alt="Modern infrastructure"
        className="absolute inset-0 w-full h-full object-cover"
        src="https://images.unsplash.com/photo-1486406146926-c627a92ad11?q=80&w=1000&auto=format&fit=crop"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/70 to-black/60"></div>

      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col justify-center p-20 text-white">
        <div className="max-w-md">
          <div className="w-16 h-1 bg-white/40 mb-10"></div>
          <blockquote className="text-4xl font-headline font-black leading-tight mb-10 tracking-tighter">
            "HydroCivic has transformed how we manage our city's resources. The
            transparency and real-time data are game-changers for municipal
            infrastructure."
          </blockquote>
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-full border-2 border-white/30 bg-white/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">person</span>
            </div>
            <div>
              <p className="font-headline font-black text-xl tracking-tight leading-none mb-1">
                Dr. Elena Rodriguez
              </p>
              <p className="text-white/70 text-[10px] font-black uppercase tracking-widest font-headline">
                Director of Public Works
              </p>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-10 pt-12 border-t border-white/20">
            <div>
              <div className="text-5xl font-black font-headline tracking-tighter leading-none mb-2">
                1.2M+
              </div>
              <div className="text-[10px] uppercase font-black tracking-widest text-white/70 font-headline leading-relaxed">
                Residents Served
              </div>
            </div>
            <div>
              <div className="text-5xl font-black font-headline tracking-tighter leading-none mb-2">
                30%
              </div>
              <div className="text-[10px] uppercase font-black tracking-widest text-white/70 font-headline leading-relaxed">
                Efficiency Gain
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthTestimonial;
