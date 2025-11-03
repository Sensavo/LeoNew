import React from "react";
import { Button } from "@/components/ui/button";

export const StickyInstallBar = ({ onInstall }) => {
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    const hero = document.getElementById("hero-section");
    if (!hero) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => setVisible(!e.isIntersecting));
      },
      { threshold: 0.2 }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-4 z-[60] transition-all ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"
      }`}
    >
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 rounded-2xl border bg-white/80 px-4 py-3 shadow-xl backdrop-blur">
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-slate-900">Install Image Searcher</span>
          <span className="text-xs text-slate-600">Reverse search across 30+ engines in two clicks</span>
        </div>
        <Button size="sm" onClick={onInstall} className="bg-primary text-primary-foreground hover:bg-primary/90">Add to Chrome</Button>
      </div>
    </div>
  );
};

export default StickyInstallBar;
