import React from "react";

const BRAND_META = {
  Google: { slug: "google" },
  Bing: { slug: "bing" },
  Yandex: { slug: "yandex" },
  Baidu: { slug: "baidu" },
  TinEye: { slug: "tineye" },
  DuckDuckGo: { slug: "duckduckgo" },
  Reddit: { slug: "reddit" },
  Pinterest: { slug: "pinterest" },
  Yahoo: { slug: "yahoo" },
};

export const BrandBadge = ({ name }) => {
  const meta = BRAND_META[name] || { slug: name.toLowerCase() };
  const local = `/brands/${meta.slug}.svg`;
  return (
    <div className="flex items-center gap-3 text-base" title={name}>
      <span className="inline-flex items-center justify-center h-9 w-9 rounded-full ring-1 ring-slate-200 bg-white overflow-hidden shadow-sm">
        <img src={local} alt={`${name} logo`} className="h-5 w-5" />
      </span>
      <span className="text-slate-900 font-semibold">{name}</span>
    </div>
  );
};
export default BrandBadge;
