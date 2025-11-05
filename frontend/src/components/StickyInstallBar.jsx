import React from "react";
import { Button } from "@/components/ui/button";
import { X, ExternalLink } from "lucide-react";

export const StickyInstallBar = ({ onInstall }) => {
  const [visible, setVisible] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(
    localStorage.getItem("cta_fab_dismissed") === "1"
  );

  React.useEffect(() => {
    const hero = document.getElementById("hero-section");
    if (!hero) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => setVisible(!e.isIntersecting));
      },
      { threshold: 0.15 }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  const close = () => {
    setDismissed(true);
    localStorage.setItem("cta_fab_dismissed", "1");
  };

  if (!visible || dismissed) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <div className="flex items-center gap-3 rounded-full border bg-white/95 px-3 py-2 shadow-xl backdrop-blur soft-shadow">
        <span className="hidden sm:inline text-sm text-slate-700">Install Image Searcher</span>
        <Button size="sm" onClick={onInstall} className="rounded-full bg-[#4F90F1] hover:bg-[#3d7fe3] text-white px-3">
          Add to Chrome <ExternalLink className="h-3.5 w-3.5" />
        </Button>
        <button aria-label="Dismiss" onClick={close} className="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default StickyInstallBar;
