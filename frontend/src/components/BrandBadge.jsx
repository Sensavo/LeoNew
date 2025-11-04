import React from "react";

export const BrandBadge = ({ name }) => {
  const slug = (name || "").toLowerCase().replace(/\s+/g, "");
  const iconUrl = `/brands/${slug}.svg`;
  const [hover, setHover] = React.useState(false);
  const color = hover ? "#0b1220" : "#334155"; // slate-700 -> darker on hover

  return (
    <div className="flex items-center gap-3 text-base" title={name} onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}>
      <span className="inline-flex items-center justify-center h-9 w-9 rounded-full ring-1 ring-slate-200 bg-white shadow-sm">
        <span
          className="h-5 w-5"
          style={{
            backgroundColor: color,
            WebkitMaskImage: `url(${iconUrl})`,
            maskImage: `url(${iconUrl})`,
            WebkitMaskSize: "contain",
            maskSize: "contain",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
            display: "inline-block",
          }}
        />
      </span>
      <span className="text-slate-800 font-semibold">{name}</span>
    </div>
  );
};

export default BrandBadge;
