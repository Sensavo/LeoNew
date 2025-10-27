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
  const remote = `https://cdn.simpleicons.org/${meta.slug}/${meta.color}`;
  const local = `/brands/${meta.slug}.svg`;
  const [src, setSrc] = React.useState(remote);
  return (
    <div className="flex items-center gap-2 text-sm" title={name}>
      <span className="inline-flex items-center justify-center h-7 w-7 rounded-full ring-1 ring-slate-200 bg-white overflow-hidden">
        <img src={src} alt={`${name} logo`} className="h-4 w-4" onError={() => setSrc(local)} />
      </span>
      <span className="text-slate-700 font-medium">{name}</span>
    </div>
  );
};
export default BrandBadge;
