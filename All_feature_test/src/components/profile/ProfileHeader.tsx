import React from "react";

const ProfileHeader = () => {
  return (
    <section className="mb-12">
      <div className="flex flex-col md:flex-row items-start md:items-end gap-8">
        <div className="relative">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden shadow-2xl">
            <img
              alt="Profile Picture"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvyeu1r71UrqaIHlDZnlXASfhDxYMj8Ie6nDL2ApYiU1FaAzEYDYnXhdvbhPbqgMMiiCYWk6ZHcYg0fVrDzPDEXIEwblcFPk-SYYR_rhtHvbB14RqehWenAHR4_OKFdfEG56bno97qm3U9C7YM0cBmsN1ahy_-gsJvo3GAsw3dN03QrxuwWupO7vATMhL6N23mFscSezUDvrdkQhLzPUsULo-fbysurv1AHwoT5XYPCSy1sNrquYDmeM_l-z0Gg5IMCS6oOIUjhjY"
            />
          </div>
          <button className="absolute -bottom-2 -right-2 bg-primary text-white p-2 rounded-lg shadow-lg hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-sm">edit</span>
          </button>
        </div>
        <div className="flex-grow space-y-3">
          <div className="flex flex-wrap items-center gap-4">
            <h1 className="text-4xl md:text-5xl font-black font-headline tracking-tighter text-on-surface uppercase leading-none">
              Alex Thompson
            </h1>
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest font-headline">
              Master Steward
            </span>
          </div>
          <div className="flex flex-wrap gap-8 text-on-surface-variant font-black uppercase tracking-widest text-[10px] font-headline">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm text-primary">
                phone
              </span>
              <span>+1 (555) 234-8890</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm text-primary">
                location_on
              </span>
              <span>River North District</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileHeader;
