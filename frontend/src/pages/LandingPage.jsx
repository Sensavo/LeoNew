import React, { useRef, useState, useEffect } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import BrandBadge from "@/components/BrandBadge";
import StickyInstallBar from "@/components/StickyInstallBar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { toast } from "@/components/ui/sonner";
import { mock } from "@/mock";
import { Zap, Layers, ShieldCheck, ExternalLink, Play, Check } from "lucide-react";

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
        <FeatureMatrix />
        <Screenshots />
        <FAQ />
        <CTA onAddToChrome={onAddToChrome} />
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
      <Footer />
    </div>
  );
}

function Header({ onAddToChrome, onOpenVideo }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/85 border-b border-slate-200/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <BrandLogo />
        <nav className="hidden md:flex items-center gap-8 text-[15px] text-slate-700">
          <a href="#features" className="hover:text-slate-900 font-medium">Features</a>
          <a href="#how" className="hover:text-slate-900 font-medium">How it works</a>
          <a href="#faq" className="hover:text-slate-900 font-medium">FAQ</a>
          <a href="#privacy" className="hover:text-slate-900 font-medium">Privacy</a>
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="ghost" className="hidden sm:inline-flex" onClick={onOpenVideo}>
            <Play className="h-4 w-4" /> Tutorial
          </Button>
          <Button size="lg" onClick={onAddToChrome} className="bg-primary text-primary-foreground hover:bg-primary/90">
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
      {/* angled gradient band */}
      <div className="absolute -top-20 left-0 right-0 h-[70%] -z-10 rotate-[-3deg]" style={{background:"var(--grad-hero)"}} />
      <div className="absolute inset-0 -z-20 noise-overlay" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-20 md:grid-cols-2 md:pb-28 md:pt-28">
        <div>
          <Badge className="mb-5 bg-slate-900 text-white">New</Badge>
          <h1 className="font-extrabold tracking-tight text-5xl md:text-6xl text-slate-900" style={{fontFamily:"Manrope, ui-sans-serif"}}>
            Discover, verify, and explore with Image Searcher
          </h1>
          <p className="mt-5 max-w-xl text-slate-600 text-lg">{mock.hero}</p>

          {/* Proof chips */}
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-4 py-2 ring-1 ring-slate-900/10"><Zap className="h-4 w-4" /> 2‑click workflow</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 ring-1 ring-slate-200 text-slate-900"><Layers className="h-4 w-4" /> 30+ engines</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button size="lg" onClick={onAddToChrome} className="bg-primary text-primary-foreground hover:bg-primary/90">Add to Chrome<ExternalLink className="h-4 w-4" /></Button>
            <Button size="lg" variant="outline" onClick={onOpenVideo}><Play className="h-4 w-4" /> Watch tutorial</Button>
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

function FeatureMatrix() {
  const items = [
    { icon: ShieldCheck, title: "Privacy‑aware", desc: "Only the selected image is sent to your chosen engine." },
    { icon: Zap, title: "Fast launch", desc: "Trigger multi‑engine search from context menu or toolbar." },
    { icon: Layers, title: "Flexible modes", desc: "URL, File, Capture, and Browse for any context." },
    { icon: Check, title: "Works everywhere", desc: "Public, private sites and local files." },
  ];
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-12">
        <h2 className="text-4xl font-extrabold tracking-tight" style={{fontFamily:"Manrope"}}>Built for speed and accuracy</h2>
        <p className="mt-3 max-w-2xl text-slate-600">Best‑in‑class workflows for fact‑checkers, researchers and creators.</p>
      </div>
      <div className="overflow-hidden rounded-2xl border bg-white">
        {items.map((it, idx) => (
          <div key={it.title} className={`grid grid-cols-1 gap-4 p-6 md:grid-cols-[auto_1fr] items-start ${idx !== items.length-1 ? 'border-b' : ''}`}>
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-slate-900 text-white"><it.icon className="h-6 w-6" /></div>
            <div>
              <h4 className="text-lg font-bold">{it.title}</h4>
              <p className="mt-1 text-sm text-slate-600">{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Screenshots() {
  const shots = ["/images/shot1.jpg","/images/shot2.jpg","/images/shot3.jpg"];
  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <div className="mb-6 flex items-end justify-between">
        <h3 className="text-3xl font-extrabold" style={{fontFamily:"Manrope"}}>In action</h3>
        <span className="text-sm text-slate-500">Product screenshots</span>
      </div>
      <div className="relative">
        <Carousel className="w-full">
          <CarouselContent>
            {shots.map((src, i) => (
              <CarouselItem key={src}>
                <div className="overflow-hidden rounded-xl border bg-white shadow relative">
                  <div className="aspect-[16/9] w-full relative">
                    <img src={src} alt={`Image Searcher screenshot ${i + 1}`} className="h-full w-full object-cover" />
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-10">
        <h2 className="text-4xl font-extrabold tracking-tight" style={{fontFamily:"Manrope"}}>Frequently asked questions</h2>
      </div>
      <Accordion type="single" collapsible className="w-full">
        {mock.faqs.map((f, idx) => (
          <AccordionItem key={idx} value={`item-${idx}`}>
            <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
            <AccordionContent>
              <p className="text-slate-600">{f.a}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function CTA({ onAddToChrome }) {
  return (
    <section id="privacy" className="relative overflow-hidden py-20 text-white">
      <div className="absolute inset-0 animate-gradient-slow" style={{background:"var(--grad-cta)"}} />
      <div className="absolute inset-0 noise-overlay" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <h3 className="text-4xl font-extrabold" style={{fontFamily:"Manrope"}}>Install Image Searcher</h3>
            <p className="mt-3 max-w-2xl text-white/90">Selected images are sent only to the service you choose for searching. Review details in our privacy policy.</p>
          </div>
          <div className="flex items-center gap-4 md:justify-end">
            <Button size="lg" onClick={onAddToChrome} className="bg-white text-slate-900 hover:bg-white/90 shadow-[0_24px_70px_-25px_rgba(0,0,0,.45)]">
              Add to Chrome <span aria-hidden>→</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <BrandLogo withText={true} />
        <p className="text-xs text-slate-500">© {new Date().getFullYear()} Image Searcher. All rights reserved.</p>
        <div className="flex items-center gap-5 text-sm">
          <a className="hover:text-slate-900 font-medium" href="#privacy">Privacy</a>
          <a className="hover:text-slate-900 font-medium" href="#faq">FAQ</a>
          <a className="hover:text-slate-900 font-medium" href="#features">Features</a>
        </div>
      </div>
    </footer>
  );
}
