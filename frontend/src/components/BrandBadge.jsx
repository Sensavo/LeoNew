import React from "react";

const BRAND_META = {
  Google: { slug: "google", color: "4285F4" },
  Bing: { slug: "bing", color: "008373" },
  Yandex: { slug: "yandex", color: "FF0000" },
  Baidu: { slug: "baidu", color: "2319DC" },
  TinEye: { slug: "tineye", color: "2DBECD" },
  DuckDuckGo: { slug: "duckduckgo", color: "DE5833" },
  Reddit: { slug: "reddit", color: "FF4500" },
  Pinterest: { slug: "pinterest", color: "E60023" },
  Yahoo: { slug: "yahoo", color: "6001D2" },
};

export const BrandBadge = ({ name }) => {
  const meta = BRAND_META[name] || { slug: name.toLowerCase(), color: "475569" };
  const local = `/brands/${meta.slug}.svg`;
  return (
    <div className="flex items-center gap-2 text-sm" title={name}>
      <span className="inline-flex items-center justify-center h-8 w-8 rounded-full ring-1 ring-slate-200 bg-white overflow-hidden">
        <img src={local} alt={`${name} logo`} className="h-4 w-4" />
      </span>
      <span className="text-slate-800 font-semibold">{name}</span>
    </div>
  );
};
export default BrandBadge;
