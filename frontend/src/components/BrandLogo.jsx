import React from "react";
import { Image } from "lucide-react";

export const BrandLogo = ({ className = "", withText = true }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div
        className="relative grid h-8 w-8 place-items-center rounded-lg bg-teal-600/90 text-white ring-1 ring-white/20 shadow-md"
        style={{ backdropFilter: "blur(8px)" }}
      >
        <Image className="h-5 w-5" />
      </div>
      {withText && (
        <span className="font-extrabold tracking-tight text-xl" style={{fontFamily:"Manrope, ui-sans-serif, system-ui"}}>
          Image Searcher
        </span>
      )}
    </div>
  );
};
