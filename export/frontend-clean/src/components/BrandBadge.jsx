import React from "react";

export const BrandBadge = ({ name }) => {
  const slug = (name || "").toLowerCase().replace(/\s+/g, "");
  const iconUrl = `/brands/${slug}.svg`;
  const [hover, setHover] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const ringCls = hover ? "ring-primary" : "ring-slate-200";
  const letter = (name || "?").charAt(0).toUpperCase();

  return (
    <div
      className="flex items-center gap-3 text-sm"
      title={name}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <span className={`inline-flex items-center justify-center h-8 w-8 rounded-full ring-1 ${ringCls} bg-white shadow-sm`}>
        {!failed ? (
          <img src={iconUrl} alt={`${name} logo`} className="h-4 w-4 object-contain" onError={() => setFailed(true)} />
        ) : (
          <span className="text-[10px] font-semibold text-slate-700 select-none">{letter}</span>
        )}
      </span>
      <span className="text-slate-700 font-medium">{name}</span>
    </div>
  );
};

export default BrandBadge;
