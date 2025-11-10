import React, { useRef, useState, useEffect } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import BrandBadge from "@/components/BrandBadge";
// import DeviceFrame from "@/components/DeviceFrame";
// import EngineTabs from "@/components/EngineTabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "@/components/ui/sonner";
import { mock } from "@/mock";
// import { LOGO_DATA_URL } from "@/assets/logoBase64";
import { Zap, Layers, ExternalLink, Play, ChevronRight, Link, Image as ImageIcon, Camera, FolderOpen, Download, MousePointerClick, Search } from "lucide-react";

function getIconPath(name) {
  const slug = (name || "").toLowerCase().replace(/\s+/g, "");
  if (slug === "reddit") return "/brands/reddit.webp";
  if (slug === "tineye") return "/brands/tineye.png";
  return `/brands/${slug}.svg`;
}

function OrbitLogo({ name, size = 48, className = "" }) {
  const iconUrl = getIconPath(name);
  const [failed, setFailed] = useState(false);
  const letter = (name || "?").charAt(0).toUpperCase();
  const box = size + 22; // padding + ring
  return (
    <span className={`inline-flex items-center justify-center rounded-full bg-white ring-1 ring-slate-200 shadow-sm pointer-events-none select-none ${className}`}
          style={{width: box, height: box}}>
      {!failed ? (
        <img src={iconUrl} alt={`${name} logo`} style={{width: size, height: size}} className="object-contain" onError={() => setFailed(true)} />
      ) : (
        <span className="text-[12px] font-semibold text-slate-700 select-none">{letter}</span>
      )}
    </span>
  );
}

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

  // Simple intersection observer to reveal elements on scroll
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <Header onAddToChrome={onAddToChrome} onOpenVideo={() => setOpen(true)} />
      <main>
        <Hero onAddToChrome={onAddToChrome} onOpenVideo={() => setOpen(true)} />
        <EnginesStrip refEl={enginesRef} />
        <HowItWorks />
        <ModesGrid />
        <Showcase />
        <QuickStart onAddToChrome={onAddToChrome} onOpenVideo={() => setOpen(true)} />
        <FAQAccordion />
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
          <Button variant="ghost" className="hidden sm:inline-flex text-slate-700 hover:bg-accent" onClick={onOpenVideo}>
            <Play className="h-4 w-4" /> Tutorial
          </Button>
          <Button size="lg" className="rounded-full px-5" onClick={onAddToChrome}>
            Add to Chrome <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero({ onAddToChrome, onOpenVideo }) {
  const engines = mock.engines.slice(0, 8);
  const extras = ["/images/float1.png","/images/float2.png","/images/float3.png","/images/float4.png"];

  // Define neat anchor angles (no overlap): 6 outer + 3 inner
  const outerAngles = [0, 60, 120, 180, 240, 300];
  const innerAngles = [30, 150, 270];
  const outer = engines.slice(0, Math.min(outerAngles.length, engines.length));
  const inner = engines.slice(outer.length, Math.min(outer.length + innerAngles.length, engines.length));

  const rOuter = 200;
  const rInner = 135;
  const rMid = 165; // for extra images

  return (
    <section id="hero-section" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 wave-bg" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pb-16 pt-16 md:grid-cols-2 md:pb-24 md:pt-24">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <Badge className="bg-slate-900 text-white">New</Badge>
            <span className="brand-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs"><Zap className="h-3.5 w-3.5 opacity-80" /> 2‑click workflow</span>
            <span className="brand-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs"><Layers className="h-3.5 w-3.5 opacity-80" /> 30+ engines</span>
          </div>
          <h1 className="font-extrabold tracking-tight text-[44px] md:text-[56px] leading-[1.05] text-slate-900" style={{fontFamily:"Manrope, ui-sans-serif"}}>
            Discover, verify, and explore with Image Searcher
          </h1>
          <p className="mt-5 max-w-xl text-slate-600 text-lg">{mock.hero}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button size="lg" className="h-12 px-6 rounded-full shadow-none" onClick={onAddToChrome}>Add to Chrome <ExternalLink className="h-5 w-5" /></Button>
            <Button size="lg" variant="outline" onClick={onOpenVideo} className="h-12 px-6 rounded-full"><Play className="h-5 w-5" /> Watch tutorial</Button>
          </div>
        </div>
        <div className="relative reveal">
          <div className="relative mx-auto h-[560px] w-[560px]">
            {/* Center icon with highest z-index */}
            <img src="/images/logo-hero.png" alt="center" className="absolute z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-20 w-20 md:h-24 md:w-24 object-contain" />

            {/* Outer ring floats */}
            <div className="absolute inset-0 z-0">
              {outer.map((e, i) => {
                const a = outerAngles[i % outerAngles.length];
                const x = Math.cos((a*Math.PI)/180) * rOuter;
                const y = Math.sin((a*Math.PI)/180) * rOuter;
                const cls = ["float-a","float-b","float-c","float-d"][i % 4];
                return (
                  <div key={e} className={`absolute left-1/2 top-1/2 ${cls}`} style={{ "--x": `${x}px`, "--y": `${y}px`, animationDelay: `${i*0.4}s` }}>
                    <OrbitLogo name={e} size={48} />
                  </div>
                );
              })}
            </div>

            {/* Inner ring floats (smaller drift) */}
            <div className="absolute inset-0 z-0">
              {inner.map((e, i) => {
                const a = innerAngles[i % innerAngles.length];
                const x = Math.cos((a*Math.PI)/180) * rInner;
                const y = Math.sin((a*Math.PI)/180) * rInner;
                const cls = ["float-b","float-c","float-d","float-a"][i % 4];
                return (
                  <div key={e} className={`absolute left-1/2 top-1/2 ${cls}`} style={{ "--x": `${x}px`, "--y": `${y}px`, animationDelay: `${i*0.5}s` }}>
                    <OrbitLogo name={e} size={44} />
                  </div>
                );
              })}
            </div>

            {/* Mid ring extra images with lower opacity */}
            <div className="absolute inset-0 z-0">
              {extras.map((src, i) => {
                const a = 30 + (360 / extras.length) * i;
                const x = Math.cos((a*Math.PI)/180) * rMid;
                const y = Math.sin((a*Math.PI)/180) * rMid;
                const cls = ["float-c","float-d","float-a","float-b"][i % 4];
                return (
                  <img key={src} src={src} alt="floating" className={`absolute left-1/2 top-1/2 opacity-80 ${cls}`} style={{ "--x": `${x}px`, "--y": `${y}px`, width: 44, height: 44, animationDelay: `${i*0.6}s` }} />
                );
              })}
            </div>
          </div>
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
    </section>
  );
});

function HowItWorks() {
  const steps = [
    { title: "Install", desc: "Add from Chrome Web Store", icon: Download },
    { title: "Right‑click & pick", desc: "Choose one or more engines", icon: MousePointerClick },
    { title: "Review results", desc: "Open tabs and verify sources", icon: Search },
  ];
  return (
    <section id="how" className="">
      <div className="mx-auto max-w-6xl px-6 py-20 reveal">
        <div className="mb-6">
          <h3 className="text-[32px] md:text-[40px] font-extrabold" style={{fontFamily:"Manrope"}}>How it works</h3>
          <p className="text-slate-700 text-[16px] md:text-[17px]">Three simple steps to run a reverse image search anywhere on the web.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="relative rounded-2xl border bg-white p-7 soft-shadow transition-transform hover:-translate-y-0.5 reveal">
                <div className="flex items-start gap-4">
                  <div className="grid h-16 w-16 place-items-center rounded-xl bg-[rgba(155,93,229,.10)] text-primary">
                    <Icon className="h-8 w-8" />
                  </div>
                  <div>
                    <div className="font-bold text-[16px] md:text-[17px]">{i+1}. {s.title}</div>
                    <div className="text-sm text-slate-600 mt-0.5">{s.desc}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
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
    <section id="modes" className="section-alt">
      <div className="mx-auto max-w-6xl px-6 py-16 reveal">
        <div className="mb-6">
          <h3 className="text-[28px] font-extrabold" style={{fontFamily:"Manrope"}}>Flexible search modes</h3>
          <p className="text-slate-600">Choose how you start a reverse image search.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-4">
          {modes.map(({icon:Icon, title, desc}) => (
            <div key={title} className="rounded-2xl border bg-white p-5 soft-shadow reveal">
              <div className="mb-3 grid h-10 w-10 place-items-center rounded-full bg-[rgba(155,93,229,.10)] text-primary"><Icon className="h-5 w-5" /></div>
              <h4 className="font-bold">{title}</h4>
              <p className="text-sm text-slate-600 mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  const shots = ["/images/shot1.jpg","/images/shot2.jpg","/images/shot3.jpg"];
  return (
    <section id="showcase" className="section-alt">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-6 flex items-end justify-between reveal">
          <div>
            <h2 className="text-[40px] font-extrabold" style={{fontFamily:"Manrope"}}>In action</h2>
            <p className="mt-2 text-slate-600">See Image Searcher in real workflows.</p>
          </div>
          <a className="text-primary hover:underline text-sm" href="#faq">See FAQ</a>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="md:col-span-2 overflow-hidden soft-shadow reveal"><CardContent className="p-0"><div className="relative aspect-[16/9]"><img src={shots[1]} alt="Screenshot large" className="h-full w-full object-cover" /></div></CardContent></Card>
          <div className="grid gap-6">
            <Card className="overflow-hidden soft-shadow reveal"><CardContent className="p-0"><div className="relative aspect-[16/9]"><img src={shots[0]} alt="Screenshot" className="h-full w-full object-cover" /></div></CardContent></Card>
            <Card className="overflow-hidden soft-shadow reveal"><CardContent className="p-0"><div className="relative aspect-[16/9]"><img src={shots[2]} alt="Screenshot" className="h-full w-full object-cover" /></div></CardContent></Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuickStart({ onAddToChrome, onOpenVideo }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-[28px] font-extrabold" style={{fontFamily:"Manrope"}}>Get started quickly</h3>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border bg-white p-6 soft-shadow reveal">
          <div className="flex items-start gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-[rgba(155,93,229,.10)] text-primary"><Download className="h-5 w-5" /></div>
            <div>
              <h4 className="font-bold">Install the extension</h4>
              <p className="text-sm text-slate-600">One click to add from Chrome Web Store and start reverse searching.</p>
              <div className="mt-4"><Button onClick={onAddToChrome}>Add to Chrome <ExternalLink className="h-4 w-4" /></Button></div>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border bg-white p-6 soft-shadow reveal">
          <div className="flex items-start gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-[rgba(155,93,229,.10)] text-primary"><Play className="h-5 w-5" /></div>
            <div>
              <h4 className="font-bold">Watch the tutorial</h4>
              <p className="text-sm text-slate-600">See a short walkthrough to master the 2‑click workflow.</p>
              <div className="mt-4"><Button variant="outline" onClick={onOpenVideo}>Watch tutorial</Button></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQAccordion() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-6 py-20 reveal">
      <div className="mb-6">
        <h2 className="text-[32px] md:text-[36px] font-extrabold tracking-tight" style={{fontFamily:"Manrope"}}>Frequently asked</h2>
      </div>
      <Accordion type="single" collapsible className="w-full divide-y">
        {mock.faqs.map((f, idx) => (
          <AccordionItem key={idx} value={`faq-${idx}`} className="border-b-0">
            <AccordionTrigger className="text-left text-[16px] font-semibold hover:no-underline rounded-md py-3 px-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background">
              {f.q}
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-slate-600 text-sm leading-relaxed pr-2">{f.a}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function FooterClean() {
  return (
    <footer className="bg-white/80 backdrop-blur">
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
          <a className="text-slate-600 hover:text-slate-900" href="#faq">Privacy</a>
          <a className="text-slate-600 hover:text-slate-900" href="#faq">Terms</a>
        </div>
      </div>
      <div className="py-4">
        <div className="mx-auto max-w-6xl px-6 text-left text-xs text-slate-500">© 2025 Image Searcher. All rights reserved.</div>
      </div>
    </footer>
  );
}
