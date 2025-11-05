import React from "react";

export const BrandBadge = ({ name }) => {
  const slug = (name || "").toLowerCase().replace(/\s+/g, "");
  const iconUrl = `/brands/${slug}.svg`;
  const [hover, setHover] = React.useState(false);
  const color = hover ? "#4F90F1" : "#64748B"; // hover to primary

  return (
    <div className="flex items-center gap-3 text-sm" title={name} onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}>
      <span className="inline-flex items-center justify-center h-8 w-8 rounded-full ring-1 ring-slate-200 bg-white shadow-sm">
        <span
          className="h-4 w-4"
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
      <span className="text-slate-700 font-medium">{name}</span>
    </div>
  );
};

export default BrandBadge;
