import React, { useRef, useState, useEffect } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import BrandBadge from "@/components/BrandBadge";
import StickyInstallBar from "@/components/StickyInstallBar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "@/components/ui/sonner";
import { mock } from "@/mock";
import { Zap, Layers, ShieldCheck, ExternalLink, Play, ChevronRight, Check } from "lucide-react";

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
        <Showcase />
        <FeatureRowsPro />
        <FAQDark />
        <DarkCTA onAddToChrome={onAddToChrome} />
      </main>
      <StickyInstallBar onInstall={onAddToChrome} />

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
      <FooterDark />
    </div>
  );
}

function Header({ onAddToChrome, onOpenVideo }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/70 border-b border-slate-800">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <BrandLogo />
        <nav className="hidden md:flex items-center gap-8 text-[15px] text-slate-300">
          <a href="#showcase" className="hover:text-white font-medium">Showcase</a>
          <a href="#features" className="hover:text-white font-medium">Features</a>
          <a href="#faq" className="hover:text-white font-medium">FAQ</a>
          <a href="#privacy" className="hover:text-white font-medium">Privacy</a>
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="hidden sm:inline-flex border-slate-700 text-slate-200 hover:bg-slate-800" onClick={onOpenVideo}>
            <Play className="h-4 w-4" /> Tutorial
          </Button>
          <Button size="lg" onClick={onAddToChrome} className="bg-cyan-500 text-slate-900 hover:bg-cyan-400">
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
      <div className="absolute inset-0 -z-10" style={{background:"var(--grad-hero)"}} />
      <div className="absolute inset-0 -z-0 noise-overlay grid-overlay split-accent" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-24 md:grid-cols-2 md:pb-28 md:pt-32">
        <div>
          {/* Top row: New + chips */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <Badge className="bg-cyan-500 text-slate-900">New</Badge>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 text-slate-100 px-3 py-1 text-xs ring-1 ring-white/15 backdrop-blur">
              <Zap className="h-3.5 w-3.5 opacity-80" /> 2‑click workflow
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 text-slate-100 px-3 py-1 text-xs ring-1 ring-white/15 backdrop-blur">
              <Layers className="h-3.5 w-3.5 opacity-80" /> 30+ engines
            </span>
          </div>

          <h1 className="font-extrabold tracking-tight text-5xl md:text-6xl text-white" style={{fontFamily:"Manrope, ui-sans-serif"}}>
            Discover, verify, and explore with Image Searcher
          </h1>
          <p className="mt-5 max-w-xl text-slate-300 text-lg">{mock.hero}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button size="lg" onClick={onAddToChrome} className="h-12 px-6 bg-cyan-500 text-slate-900 hover:bg-cyan-400 shadow-[0_14px_35px_-10px_rgba(34,211,238,.45)]">
              Add to Chrome <ExternalLink className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" onClick={onOpenVideo} className="h-12 px-6 border-white/30 text-white hover:bg-white/10">
              <Play className="h-5 w-5" /> Watch tutorial
            </Button>
          </div>
        </div>
        <div className="relative">
          <div className="relative z-10 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 shadow-2xl" style={{backdropFilter:"blur(16px)"}}>
            <div className="aspect-[16/10] w-full relative">
              <img src="/images/shot1.jpg" alt="Context menu reverse image search" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const EnginesStrip = React.forwardRef(function EnginesStrip(_, ref) {
  return (
    <section ref={ref} className="relative border-y border-slate-800 bg-slate-950/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-10 px-6 py-6 overflow-x-auto">
        {mock.engines.map((e) => (
          <BrandBadge key={e} name={e} />
        ))}
      </div>
    </section>
  );
});

function Showcase() {
  const shots = ["/images/shot1.jpg","/images/shot2.jpg","/images/shot3.jpg"];
  return (
    <section id="showcase" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="text-4xl font-extrabold text-white" style={{fontFamily:"Manrope"}}>In action</h2>
          <p className="mt-2 text-slate-400">A glimpse of Image Searcher in real workflows.</p>
        </div>
        <a className="text-slate-300 hover:text-white text-sm" href="#faq">See FAQ</a>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card className="md:col-span-2 overflow-hidden bg-slate-900 border-slate-800 group">
          <CardContent className="p-0">
            <div className="relative aspect-[16/9]">
              <img src={shots[1]} alt="Screenshot large" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
            </div>
          </CardContent>
        </Card>
        <div className="grid gap-6">
          <Card className="overflow-hidden bg-slate-900 border-slate-800 group">
            <CardContent className="p-0">
              <div className="relative aspect-[16/9]">
                <img src={shots[0]} alt="Screenshot" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
              </div>
            </CardContent>
          </Card>
          <Card className="overflow-hidden bg-slate-900 border-slate-800 group">
            <CardContent className="p-0">
              <div className="relative aspect-[16/9]">
                <img src={shots[2]} alt="Screenshot" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function FeatureRowsPro() {
  const rows = [
    { title: "Workflow", points: ["Context‑menu launch", "Multi‑engine open", "Custom defaults"], icon: Zap },
    { title: "Modes", points: ["URL & File", "Capture & Browse", "Clipboard paste"], icon: Layers },
    { title: "Privacy", points: ["Selected image only", "No analytics", "Local contexts"], icon: ShieldCheck },
  ];
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-16">
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
        {rows.map((r, idx) => {
          const Icon = r.icon;
          return (
            <div key={r.title} className={`grid grid-cols-1 md:grid-cols-[220px_1fr] items-start gap-6 p-6 ${idx!==rows.length-1? 'hairline':''}`}>
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-slate-800 text-white"><Icon className="h-5 w-5" /></div>
                <h4 className="text-white font-bold">{r.title}</h4>
              </div>
              <ul className="grid gap-2 sm:grid-cols-3">
                {r.points.map(p => (
                  <li key={p} className="flex items-center gap-2 text-slate-300"><Check className="h-4 w-4 text-cyan-400" /> {p}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function FAQDark() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-10">
        <h2 className="text-4xl font-extrabold tracking-tight text-white" style={{fontFamily:"Manrope"}}>Frequently asked</h2>
      </div>
      <div className="divide-y divide-slate-800">
        {mock.faqs.map((f, idx) => (
          <div key={idx} className="py-4">
            <Accordion type="single" collapsible>
              <AccordionItem value={`faq-${idx}`} className="border-slate-800">
                <AccordionTrigger className="text-left text-[17px] font-semibold hover:no-underline text-slate-100">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-slate-300">{f.a}</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        ))}
      </div>
    </section>
  );
}

function DarkCTA({ onAddToChrome }) {
  return (
    <section id="privacy" className="relative overflow-hidden py-20 text-white">
      <div className="absolute inset-0" style={{background:"var(--grad-cta)"}} />
      <div className="absolute inset-0 noise-overlay grid-overlay" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-10 md:grid-cols-[1.5fr_1fr]">
          <div>
            <h3 className="text-4xl font-extrabold" style={{fontFamily:"Manrope"}}>Install Image Searcher</h3>
            <p className="mt-3 max-w-2xl text-slate-300">Reverse image search across 30+ engines. Verify sources, trace origins and find better matches.</p>
          </div>
          <div className="flex items-center gap-3 md:justify-end">
            <Button size="lg" onClick={onAddToChrome} className="h-12 px-7 bg-cyan-500 text-slate-900 hover:bg-cyan-400 shadow-[0_24px_70px_-25px_rgba(34,211,238,.45)]">
              Add to Chrome <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function FooterDark() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <BrandLogo withText={true} />
          <p className="mt-3 max-w-md text-sm text-slate-400">Image Searcher — rapid reverse image search for researchers, journalists and creators.</p>
        </div>
        <div className="grid gap-2 text-sm">
          <span className="text-slate-200 font-semibold">Product</span>
          <a className="text-slate-400 hover:text-slate-200" href="#showcase">Showcase</a>
          <a className="text-slate-400 hover:text-slate-200" href="#features">Features</a>
          <a className="text-slate-400 hover:text-slate-200" href="#faq">FAQ</a>
        </div>
        <div className="grid gap-2 text-sm">
          <span className="text-slate-200 font-semibold">Legal</span>
          <a className="text-slate-400 hover:text-slate-200" href="#privacy">Privacy</a>
          <a className="text-slate-400 hover:text-slate-200" href="#">Terms</a>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">© {new Date().getFullYear()} Image Searcher. All rights reserved.</div>
    </footer>
  );
}
