import React from "react";

// Brand colors (official or close)
const COLORS = {
  google: "#4285F4",
  bing: "#008373",
  yandex: "#FF0000",
  baidu: "#2319DC",
  tineye: "#2DBECD",
  duckduckgo: "#DE5833",
  reddit: "#FF4500",
  pinterest: "#E60023",
  yahoo: "#6001D2",
};

export const BrandBadge = ({ name }) => {
  const slug = (name || "").toLowerCase().replace(/\s+/g, "");
  const color = COLORS[slug] || "#111827";
  const iconUrl = `/brands/${slug}.svg`;

  return (
    <div className="flex items-center gap-3 text-base" title={name}>
      <span className="inline-flex items-center justify-center h-9 w-9 rounded-full ring-1 ring-slate-200 bg-white shadow-sm">
        {/* Mask technique to color monochrome SVG */}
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
      <span className="text-slate-900 font-semibold">{name}</span>
    </div>
  );
};

export default BrandBadge;
