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
import { Zap, Layers, ShieldCheck, ExternalLink, Play, ChevronRight } from "lucide-react";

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
        <MetricsStrip />
        <FAQMinimal />
        <CleanCTA onAddToChrome={onAddToChrome} />
      </main>
      <StickyInstallBar onInstall={onAddToChrome} />

      <DialogVideo open={open} setOpen={setOpen} />
      <FooterMinimal />
    </div>
  );
}

function Header({ onAddToChrome, onOpenVideo }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/85 border-b border-slate-200/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <BrandLogo />
        <nav className="hidden md:flex items-center gap-8 text-[15px] text-slate-700">
          <a href="#showcase" className="hover:text-slate-900 font-medium">Showcase</a>
          <a href="#metrics" className="hover:text-slate-900 font-medium">Highlights</a>
          <a href="#faq" className="hover:text-slate-900 font-medium">FAQ</a>
          <a href="#privacy" className="hover:text-slate-900 font-medium">Privacy</a>
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="ghost" className="hidden sm:inline-flex" onClick={onOpenVideo}>
            <Play className="h-4 w-4" /> Tutorial
          </Button>
          <Button size="lg" onClick={onAddToChrome} className="bg-slate-900 text-white hover:bg-slate-800 ring-1 ring-black/5 shadow-lg">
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
      <div className="absolute -top-20 left-0 right-0 h-[70%] -z-10 rotate-[-3deg]" style={{background:"var(--grad-hero)"}} />
      <div className="absolute inset-0 -z-20 noise-overlay" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-20 md:grid-cols-2 md:pb-28 md:pt-28">
        <div>
          <Badge className="mb-5 bg-slate-900 text-white">New</Badge>
          <h1 className="font-extrabold tracking-tight text-5xl md:text-6xl text-slate-900" style={{fontFamily:"Manrope, ui-sans-serif"}}>
            Discover, verify, and explore with Image Searcher
          </h1>
          <p className="mt-5 max-w-xl text-slate-600 text-lg">{mock.hero}</p>

          {/* Proof chips – clearly NOT buttons */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 text-slate-700 px-3 py-1 text-xs ring-1 ring-slate-200">
              <Zap className="h-3.5 w-3.5 opacity-70" /> 2‑click workflow
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-slate-700 px-3 py-1 text-xs ring-1 ring-slate-200">
              <Layers className="h-3.5 w-3.5 opacity-70" /> 30+ engines
            </span>
          </div>

          {/* High-contrast CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Button size="lg" onClick={onAddToChrome} className="h-12 px-6 bg-slate-900 text-white hover:bg-slate-800 ring-1 ring-black/5 shadow-[0_14px_35px_-10px_rgba(2,6,23,.45)]">
              Add to Chrome <ExternalLink className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" onClick={onOpenVideo} className="h-12 px-6 border-slate-900 text-slate-900 hover:bg-slate-900/5">
              <Play className="h-5 w-5" /> Watch tutorial
            </Button>
          </div>
        </div>
        <div className="relative">
          <div className="relative z-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl" style={{backdropFilter:"blur(16px)"}}>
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
    <section ref={ref} className="relative border-y border-slate-200 bg-white">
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
          <h2 className="text-4xl font-extrabold" style={{fontFamily:"Manrope"}}>In action</h2>
          <p className="mt-2 text-slate-600">A glimpse of Image Searcher in real workflows.</p>
        </div>
        <a className="text-slate-700 hover:text-slate-900 text-sm" href="#faq">See FAQ</a>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card className="md:col-span-2 overflow-hidden group">
          <CardContent className="p-0">
            <div className="relative aspect-[16/9]">
              <img src={shots[1]} alt="Screenshot large" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
            </div>
          </CardContent>
        </Card>
        <div className="grid gap-6">
          <Card className="overflow-hidden group">
            <CardContent className="p-0">
              <div className="relative aspect-[16/9]">
                <img src={shots[0]} alt="Screenshot" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
              </div>
            </CardContent>
          </Card>
          <Card className="overflow-hidden group">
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

function MetricsStrip() {
  const stats = [
    { k: "Engines", v: "30+" },
    { k: "Avg. clicks", v: "2" },
    { k: "Modes", v: "4" },
    { k: "Latency", v: "<1s" },
  ];
  return (
    <section id="metrics" className="relative border-y">
      <div className="absolute inset-0" style={{background:"linear-gradient(90deg, rgba(15,23,42,0.04) 0%, rgba(15,23,42,0.04) 100%)"}} />
      <div className="relative mx-auto flex max-w-6xl items-stretch justify-between divide-x divide-slate-200 overflow-x-auto px-6">
        {stats.map((s) => (
          <div key={s.k} className="flex min-w-[180px] flex-col items-center justify-center gap-1 py-8">
            <div className="text-3xl font-extrabold" style={{fontFamily:"Manrope"}}>{s.v}</div>
            <div className="text-xs uppercase tracking-wide text-slate-500">{s.k}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FAQMinimal() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-10">
        <h2 className="text-4xl font-extrabold tracking-tight" style={{fontFamily:"Manrope"}}>Frequently asked</h2>
      </div>
      <div className="divide-y">
        {mock.faqs.map((f, idx) => (
          <div key={idx} className="py-4">
            <Accordion type="single" collapsible>
              <AccordionItem value={`faq-${idx}`}>
                <AccordionTrigger className="text-left text-[17px] font-semibold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-slate-600">{f.a}</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        ))}
      </div>
    </section>
  );
}

function CleanCTA({ onAddToChrome }) {
  return (
    <section id="privacy" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-2xl border bg-white p-10 shadow-sm">
          <div className="absolute inset-0 -z-10" style={{background:"radial-gradient(600px 200px at 10% 0%, rgba(15,23,42,.04), transparent)"}} />
          <div className="grid items-center gap-8 md:grid-cols-[1.5fr_1fr]">
            <div>
              <h3 className="text-3xl font-extrabold" style={{fontFamily:"Manrope"}}>Install Image Searcher</h3>
              <p className="mt-3 max-w-2xl text-slate-600">Reverse image search across 30+ engines. Verify sources, trace origins and find better matches.</p>
            </div>
            <div className="flex items-center gap-3 md:justify-end">
              <Button size="lg" onClick={onAddToChrome} className="h-12 px-7 bg-slate-900 text-white hover:bg-slate-800 ring-1 ring-black/5 shadow-[0_24px_70px_-25px_rgba(2,6,23,.45)]">
                Add to Chrome <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DialogVideo({ open, setOpen }) {
  return (
    <div>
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
    </div>
  );
}

function FooterMinimal() {
  return (
    <footer className="border-t bg-white/90 backdrop-blur">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <BrandLogo withText={true} />
          <p className="mt-3 max-w-md text-sm text-slate-600">Image Searcher — rapid reverse image search for researchers, journalists and creators.</p>
        </div>
        <div className="grid gap-2 text-sm">
          <span className="text-slate-900 font-semibold">Product</span>
          <a className="text-slate-600 hover:text-slate-900" href="#showcase">Showcase</a>
          <a className="text-slate-600 hover:text-slate-900" href="#metrics">Highlights</a>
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
