import React, { useRef, useState, useEffect } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import BrandBadge from "@/components/BrandBadge";
import DeviceFrame from "@/components/DeviceFrame";
import EngineTabs from "@/components/EngineTabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "@/components/ui/sonner";
import { mock } from "@/mock";
import { Zap, Layers, ExternalLink, Play, ChevronRight, Link, Image as ImageIcon, Camera, FolderOpen, Download, MousePointerClick, Search } from "lucide-react";

export default function LandingPage() {
  const [open, setOpen] = useState(false);
  const enginesRef = useRef(null);

  const onAddToChrome = () => {
    window.open(mock.chromeWebStoreUrl, "_blank", "noopener,noreferrer");
    const clicks = Number(localStorage.getItem("add_to_chrome_clicks") || 0) + 1;
    localStorage.setItem("add_to_chrome_clicks", String(clicks));
    toast("Opening Chrome Web Store…", { description: "Thanks for supporting Image Searcher" });
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) document.documentElement.style.scrollBehavior = "smooth";
    return () => { document.documentElement.style.scrollBehavior = "auto"; };
  }, []);

  return (
    <div className="min-h-screen">
      <Header onAddToChrome={onAddToChrome} onOpenVideo={() => setOpen(true)} />
      <main>
        <Hero onAddToChrome={onAddToChrome} onOpenVideo={() => setOpen(true)} />
        <EnginesStrip refEl={enginesRef} />
        <HowItWorksColor />
        <ModesGrid />
        <EngineCompare />
        <Showcase />
        <FAQModernColor />
        <PrimaryCTA onAddToChrome={onAddToChrome} />
      </main>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl overflow-hidden p-0">
          <DialogHeader className="sr-only">
            <DialogTitle>Image Searcher Tutorial</DialogTitle>
            <DialogDescription>Embedded YouTube walkthrough</DialogDescription>
          </DialogHeader>
          <div className="aspect-video w-full bg-black">
            <iframe
              title="Image Searcher tutorial"
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${mock.tutorialYoutubeId}?autoplay=1&rel=0`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </DialogContent>
      </Dialog>

      <FooterClean />
    </div>
  );
}

function Header({ onAddToChrome, onOpenVideo }) {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <BrandLogo />
        <nav className="hidden md:flex items-center gap-8 text-[15px] text-slate-700">
          <a href="#modes" className="hover:text-slate-900 font-medium">Modes</a>
          <a href="#engines" className="hover:text-slate-900 font-medium">Engines</a>
          <a href="#how" className="hover:text-slate-900 font-medium">How it works</a>
          <a href="#faq" className="hover:text-slate-900 font-medium">FAQ</a>
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="hidden sm:inline-flex border-[#4F90F1] text-[#4F90F1] hover:bg-[#EBF5FF]" onClick={onOpenVideo}>
            <Play className="h-4 w-4" /> Tutorial
          </Button>
          <Button size="lg" onClick={onAddToChrome} className="bg-[#4F90F1] text-white hover:bg-[#3d7fe3] rounded-full px-5">
            Add to Chrome <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero({ onAddToChrome, onOpenVideo }) {
  return (
    <section id="hero-section" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 wave-bg" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pb-16 pt-16 md:grid-cols-2 md:pb-24 md:pt-24">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <Badge className="brand-gradient text-white">New</Badge>
            <span className="inline-flex items-center gap-1.5 rounded-full brand-chip px-3 py-1 text-xs"><Zap className="h-3.5 w-3.5" /> 2‑click workflow</span>
            <span className="inline-flex items-center gap-1.5 rounded-full brand-chip px-3 py-1 text-xs"><Layers className="h-3.5 w-3.5" /> 30+ engines</span>
          </div>
          <h1 className="font-extrabold tracking-tight text-[44px] md:text-[56px] leading-[1.05] text-slate-900" style={{fontFamily:"Manrope, ui-sans-serif"}}>
            Discover, verify, and explore with <span className="text-gradient">Image Searcher</span>
          </h1>
          <p className="mt-5 max-w-xl text-slate-600 text-lg">{mock.hero}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button size="lg" onClick={onAddToChrome} className="h-12 px-6 text-white rounded-full shadow-[0_12px_30px_rgba(155,93,229,.25)]" style={{background:"var(--brand-grad)"}}>
              Add to Chrome <ExternalLink className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" onClick={onOpenVideo} className="h-12 px-6 rounded-full border-[#b87aef] text-[#8b5cf6] hover:bg-[#f6ecff]">
              <Play className="h-5 w-5" /> Watch tutorial
            </Button>
          </div>
        </div>
        <div className="relative">
          <DeviceFrame>
            <div className="grid gap-3">
              <h4 className="text-sm font-semibold text-slate-800">Quick launch engines</h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {mock.engines.slice(0,6).map((e) => (
                  <label key={e} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-slate-50">
                    <input type="checkbox" defaultChecked className="accent-[#9b5de5]" />
                    <span>{e}</span>
                  </label>
                ))}
              </div>
              <Button className="rounded-full text-white mt-2" style={{background:"var(--brand-grad)"}}>Run reverse search</Button>
            </div>
          </DeviceFrame>
        </div>
      </div>
    </section>
  );
}

const EnginesStrip = React.forwardRef(function EnginesStrip(_, ref) {
  return (
    <section ref={ref} id="engines" className="relative border-y bg-white/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-10 px-6 py-5 overflow-x-auto">
        {mock.engines.map((e) => (
          <BrandBadge key={e} name={e} />
        ))}
      </div>
      <div className="h-0.5 brand-gradient" />
    </section>
  );
});

function HowItWorksColor() {
  const steps = [
    { title: "Install", desc: "Add from Chrome Web Store", icon: Download },
    { title: "Right‑click & pick", desc: "Choose one or more engines", icon: MousePointerClick },
    { title: "Review results", desc: "Open tabs and verify sources", icon: Search },
  ];
  return (
    <section id="how" className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-6">
        <h3 className="text-[28px] font-extrabold" style={{fontFamily:"Manrope"}}>How it works</h3>
        <p className="text-slate-600">Three simple steps to run a reverse image search anywhere on the web.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={s.title} className="relative rounded-2xl border bg-white p-6 soft-shadow halo transition-transform hover:-translate-y-0.5">
              <div className="absolute inset-x-0 top-0 h-1.5 brand-gradient" />
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl text-white" style={{background:"var(--brand-grad)"}}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-bold">{i+1}. {s.title}</div>
                  <div className="text-sm text-slate-600">{s.desc}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ModesGrid() {
  const modes = [
    { icon: Link, title: "URL", desc: "Paste or select image URLs." },
    { icon: ImageIcon, title: "File", desc: "Upload image files directly." },
    { icon: Camera, title: "Capture", desc: "Capture from screen or clipboard." },
    { icon: FolderOpen, title: "Browse", desc: "Pick from device library." },
  ];
  return (
    <section id="modes" className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-6">
        <h3 className="text-[28px] font-extrabold" style={{fontFamily:"Manrope"}}>Flexible search modes</h3>
        <p className="text-slate-600">Choose how you start a reverse image search.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-4">
        {modes.map(({icon:Icon, title, desc}) => (
          <div key={title} className="rounded-2xl border bg-white p-5 soft-shadow">
            <div className="mb-3 grid h-10 w-10 place-items-center rounded-full text-white" style={{background:"var(--brand-grad)"}}><Icon className="h-5 w-5" /></div>
            <h4 className="font-bold">{title}</h4>
            <p className="text-sm text-slate-600 mt-1">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function EngineCompare() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-[28px] font-extrabold" style={{fontFamily:"Manrope"}}>Compare leading engines</h3>
      </div>
      <EngineTabs />
    </section>
  );
}

function Showcase() {
  const shots = ["/images/shot1.jpg","/images/shot2.jpg","/images/shot3.jpg"];
  return (
    <section id="showcase" className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="text-[40px] font-extrabold" style={{fontFamily:"Manrope"}}>In action</h2>
          <p className="mt-2 text-slate-600">See Image Searcher in real workflows.</p>
        </div>
        <a className="text-[#9b5de5] hover:underline text-sm" href="#faq">See FAQ</a>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card className="md:col-span-2 overflow-hidden soft-shadow"><CardContent className="p-0"><div className="relative aspect-[16/9]"><img src={shots[1]} alt="Screenshot large" className="h-full w-full object-cover" /></div></CardContent></Card>
        <div className="grid gap-6">
          <Card className="overflow-hidden soft-shadow"><CardContent className="p-0"><div className="relative aspect-[16/9]"><img src={shots[0]} alt="Screenshot" className="h-full w-full object-cover" /></div></CardContent></Card>
          <Card className="overflow-hidden soft-shadow"><CardContent className="p-0"><div className="relative aspect-[16/9]"><img src={shots[2]} alt="Screenshot" className="h-full w-full object-cover" /></div></CardContent></Card>
        </div>
      </div>
    </section>
  );
}

function FAQModernColor() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-8">
        <h2 className="text-[40px] font-extrabold tracking-tight" style={{fontFamily:"Manrope"}}>Frequently asked</h2>
        <p className="text-slate-600">Answers to common questions about Image Searcher.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {[0,1].map(col => (
          <div key={col} className="rounded-2xl border bg-white p-4 soft-shadow">
            <Accordion type="single" collapsible className="w-full">
              {mock.faqs
                .filter((_,idx)=> idx % 2 === col)
                .map((f, idx) => (
                <AccordionItem key={`${col}-${idx}`} value={`faq-${col}-${idx}`}>
                  <AccordionTrigger className="text-left text-[16px] font-semibold hover:no-underline rounded-lg px-2">
                    <span className="mr-2 inline-block h-2 w-2 rounded-full" style={{background:"var(--brand-1)"}} />
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-slate-600 text-sm leading-relaxed">{f.a}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </section>
  );
}

function PrimaryCTA({ onAddToChrome }) {
  return (
    <section id="privacy" className="py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-2xl border bg-white p-10 soft-shadow">
          <div className="absolute inset-0 -z-10 brand-gradient opacity-20" />
          <div className="grid items-center gap-8 md:grid-cols-[1.5fr_1fr]">
            <div>
              <h3 className="text-3xl font-extrabold" style={{fontFamily:"Manrope"}}>Install Image Searcher</h3>
              <p className="mt-3 max-w-2xl text-slate-600">Reverse image search across 30+ engines. Verify sources, trace origins and find better matches.</p>
            </div>
            <div className="flex items-center gap-3 md:justify-end">
              <Button size="lg" onClick={onAddToChrome} className="h-12 px-7 text-white rounded-full" style={{background:"var(--brand-grad)"}}>Add to Chrome <ChevronRight className="h-5 w-5" /></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FooterClean() {
  return (
    <footer className="border-t bg-white/80 backdrop-blur">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <BrandLogo withText={true} />
          <p className="mt-3 max-w-md text-sm text-slate-600">Image Searcher — rapid reverse image search for researchers, journalists and creators.</p>
        </div>
        <div className="grid gap-2 text-sm">
          <span className="text-slate-900 font-semibold">Product</span>
          <a className="text-slate-600 hover:text-slate-900" href="#modes">Modes</a>
          <a className="text-slate-600 hover:text-slate-900" href="#engines">Engines</a>
          <a className="text-slate-600 hover:text-slate-900" href="#how">How it works</a>
          <a className="text-slate-600 hover:text-slate-900" href="#faq">FAQ</a>
        </div>
        <div className="grid gap-2 text-sm">
          <span className="text-slate-900 font-semibold">Legal</span>
          <a className="text-slate-600 hover:text-slate-900" href="#privacy">Privacy</a>
          <a className="text-slate-600 hover:text-slate-900" href="#">Terms</a>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-slate-500">© {new Date().getFullYear()} Image Searcher. All rights reserved.</div>
    </footer>
  );
}
