import React from "react";

export const BrandBadge = ({ name }) => {
  const file = name.toLowerCase().replace(/\s+/g, "");
  return (
    <div className="flex items-center gap-2 text-sm" title={name}>
      <span className="inline-flex items-center justify-center h-6 w-6 rounded-full ring-1 ring-slate-200 bg-white overflow-hidden">
        <img src={`/brands/${file}.svg`} alt={`${name} logo`} className="h-4 w-4" onError={(e)=>{e.currentTarget.style.display='none';}} />
      </span>
      <span className="text-slate-600">{name}</span>
    </div>
  );
};
export default BrandBadge;
