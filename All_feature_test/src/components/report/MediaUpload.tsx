import React from "react";

const MediaUpload = () => {
  return (
    <div className="group relative overflow-hidden bg-surface-container-lowest rounded-xl p-1 transition-all">
      <div className="bg-surface-container-low border-2 border-dashed border-outline-variant rounded-xl p-12 text-center flex flex-col items-center justify-center gap-4 hover:border-primary transition-colors cursor-pointer">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm">
          <span className="material-symbols-outlined text-3xl text-primary">
            upload_file
          </span>
        </div>
        <div>
          <p className="text-sm font-bold text-on-surface font-headline">
            Drag and drop your photos
          </p>
          <p className="text-xs text-outline mt-1 font-body">
            Supports JPG, PNG up to 10MB
          </p>
        </div>
        <button className="mt-2 px-6 py-2 bg-white text-primary border border-outline-variant text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-primary/5 transition-colors font-headline">
          Select Files
        </button>
      </div>
    </div>
  );
};

export default MediaUpload;
