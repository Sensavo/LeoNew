import React from "react";

export const BrandLogo = ({ className = "", withText = true }) => {
  const logoUrl = "https://customer-assets.emergentagent.com/job_page-polish-3/artifacts/ongqd0nc_logo_img.png";
  const [failed, setFailed] = React.useState(false);
  return (
    <a href="/" className={`flex items-center gap-2 ${className}`} aria-label="Image Searcher home">
      {!failed ? (
        <img src={logoUrl} alt="Image Searcher logo" className="h-8 w-auto object-contain" onError={() => setFailed(true)} />
      ) : (
        <div className="h-8 w-8 rounded bg-slate-200" />
      )}
      {withText && (
        <span className="font-extrabold tracking-tight text-xl" style={{fontFamily:"Manrope, ui-sans-serif, system-ui", color:"#1f2a44"}}>
          Image Searcher
        </span>
      )}
    </a>
  );
};
