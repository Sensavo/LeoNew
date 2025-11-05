import React from "react";
import { Check, Settings } from "lucide-react";

// Lightweight browser-like frame used in the hero
export const DeviceFrame = ({ children, title = "imagesearcher.app" }) => {
  return (
    <div className="rounded-2xl border bg-white soft-shadow overflow-hidden">
      <div className="flex items-center justify-between border-b px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
        </div>
        <div className="text-xs text-slate-500 truncate max-w-[60%]">{title}</div>
        <Settings className="h-4 w-4 text-slate-400" />
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
};

export default DeviceFrame;
