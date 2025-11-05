import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import BrandBadge from "@/components/BrandBadge";
import { toast } from "@/components/ui/sonner";

const ENGINES = [
  { name: "Google", desc: "Best-in-class coverage and speed for most searches." },
  { name: "Bing", desc: "Strong e-commerce and product matching." },
  { name: "TinEye", desc: "Focused reverse image index with deduping." },
  { name: "Baidu", desc: "Useful for Chinese-language web coverage." },
];

export const EngineTabs = () => {
  const onDemo = (name) => toast(`${name} demo`, { description: "Opens example search (mock)" });
  return (
    <Tabs defaultValue={ENGINES[0].name} className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        {ENGINES.map((e) => (
          <TabsTrigger key={e.name} value={e.name}>{e.name}</TabsTrigger>
        ))}
      </TabsList>
      {ENGINES.map((e) => (
        <TabsContent key={e.name} value={e.name} className="mt-6">
          <div className="rounded-2xl border bg-white p-6 soft-shadow grid gap-4 md:grid-cols-[1fr_auto] items-center">
            <div className="flex items-center gap-4">
              <BrandBadge name={e.name} />
              <p className="text-sm text-slate-600">{e.desc}</p>
            </div>
            <div className="md:text-right">
              <Button variant="outline" onClick={() => onDemo(e.name)}>Open example</Button>
            </div>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default EngineTabs;
