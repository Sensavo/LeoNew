import React from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const MODES = [
  { id: "url", label: "URL" },
  { id: "file", label: "File" },
  { id: "capture", label: "Capture" },
  { id: "browse", label: "Browse" },
];

export const ModeChips = ({ onChange }) => {
  const [value, setValue] = React.useState(
    localStorage.getItem("modes")?.split(",") || ["url", "file"]
  );

  const update = (v) => {
    const next = Array.isArray(v) && v.length ? v : [];
    setValue(next);
    localStorage.setItem("modes", next.join(","));
    onChange?.(next);
  };

  return (
    <div className="rounded-xl border border-white/30 bg-white/10 p-2 backdrop-blur">
      <ToggleGroup type="multiple" value={value} onValueChange={update} className="gap-2">
        {MODES.map((m) => (
          <ToggleGroupItem
            key={m.id}
            value={m.id}
            className="rounded-lg bg-white/10 text-white hover:bg-white/20 data-[state=on]:bg-white data-[state=on]:text-slate-900"
          >
            {m.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
};

export default ModeChips;
