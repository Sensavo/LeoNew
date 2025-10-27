import React, { useMemo, useRef, useState, useEffect } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import BrandBadge from "@/components/BrandBadge";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { toast } from "@/components/ui/sonner";
import { mock } from "@/mock";
import {
  Check,
  MousePointerClick,
  ShieldCheck,
  Grid,
  ScanSearch,
  ChevronRight,
  ExternalLink,
  Play,
} from "lucide-react";

const ICONS = { Check, MousePointerClick, ShieldCheck, Grid, ScanSearch };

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
    if (!prefersReduced) {
      document.documentElement.style.scrollBehavior = "smooth";
    }
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--grad-hero)] text-slate-900">
      <Header onAddToChrome={onAddToChrome} onOpenVideo={() => setOpen(true)} />

      <main>
        <Hero onAddToChrome={onAddToChrome} onOpenVideo={() => setOpen(true)} />
        <EnginesStrip refEl={enginesRef} />
        <Features />
        <HowItWorks />
        <Screenshots />
        <FAQ />
        <CTA onAddToChrome={onAddToChrome} />
      </main>

      <Footer />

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

function Header({ onAddToChrome, onOpenVideo }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-slate-200/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <BrandLogo />
        <nav className="hidden md:flex items-center gap-7 text-sm text-slate-700">
          <a href="#features" className="hover:text-slate-900">Features</a>
          <a href="#how" className="hover:text-slate-900">How it works</a>
          <a href="#faq" className="hover:text-slate-900">FAQ</a>
          <a href="#privacy" className="hover:text-slate-900">Privacy</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" className="hidden sm:inline-flex" onClick={onOpenVideo}>
            <Play className="h-4 w-4" /> Tutorial
          </Button>
          <Button onClick={onAddToChrome} className="bg-primary text-primary-foreground hover:bg-primary/90">
            Add to Chrome <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero({ onAddToChrome, onOpenVideo }) {
  return (
    <section className="relative">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-80px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-fuchsia-200/60 to-violet-200/60 blur-3xl animate-float-slow" />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 pb-16 pt-12 md:grid-cols-2 md:pb-24 md:pt-24">
        <div>
          <Badge className="mb-4 bg-violet-600 text-white hover:bg-violet-700">New</Badge>
          <h1 className="font-extrabold tracking-tight text-4xl md:text-5xl" style={{fontFamily:"Manrope, ui-sans-serif"}}>
            Discover, verify, and explore with Image Searcher
          </h1>
          <p className="mt-4 max-w-xl text-slate-600">
            {mock.hero}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button onClick={onAddToChrome} className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_10px_30px_-10px_rgba(31,42,68,.6)]">
              Add to Chrome
              <ExternalLink className="h-4 w-4" />
            </Button>
            <Button variant="outline" onClick={onOpenVideo}><Play className="h-4 w-4" /> Watch tutorial</Button>
          </div>
          <p className="mt-3 text-sm text-slate-500 max-w-lg">Supports Google, Bing, Yandex, Baidu, TinEye and more. Free to install.</p>
        </div>

        <div className="relative">
          <div className="relative z-10 overflow-hidden rounded-2xl border border-white/60 bg-white/70 shadow-2xl" style={{backdropFilter:"blur(16px)"}}>
            <div className="aspect-[16/10] w-full relative">
              <img referrerPolicy="no-referrer" crossOrigin="anonymous" src={mock.screenshots[0]} alt="Context menu reverse image search" className="h-full w-full object-cover" onError={(e)=>{e.currentTarget.style.display='none';}} />
              <div className="absolute inset-0 grid place-items-center bg-slate-50 text-slate-400">Screenshot preview</div>
            </div>
          </div>
          <div className="absolute -left-6 -bottom-6 z-0 h-28 w-28 rounded-xl bg-violet-100/60 animate-float-slow" />
          <div className="absolute -right-6 -top-6 z-0 h-28 w-28 rounded-full bg-rose-100/60 animate-float-slow" style={{animationDelay:'-1.5s'}} />
        </div>
      </div>
    </section>
  );
}

const EnginesStrip = React.forwardRef(function EnginesStrip(_, ref) {
  return (
    <section ref={ref} className="relative border-y border-slate-200/70 bg-white/60 backdrop-blur">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-70" style={{background:"linear-gradient(90deg, rgba(155,93,229,0.06), rgba(241,91,181,0.06))"}} />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4 overflow-x-auto">
        {mock.engines.map((e) => (
          <BrandBadge key={e} name={e} />
        ))}
      </div>
    </section>
  );
});

function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-10">
        <h2 className="text-3xl font-extrabold tracking-tight" style={{fontFamily:"Manrope"}}>Key features</h2>
        <p className="mt-2 max-w-2xl text-slate-600">Purpose‑built for researchers, journalists, and creators who need fast, accurate reverse image search.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {mock.features.map((f) => {
          const Icon = ICONS[f.icon] || Check;
          return (
            <Card key={f.title} className="group relative overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base font-bold">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-violet-50 to-rose-50 text-violet-700 ring-1 ring-violet-200">
                    <Icon className="h-5 w-5" />
                  </span>
                  {f.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">{f.description}</p>
              </CardContent>
              <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-rose-100" />
            </Card>
          );
        })}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold tracking-tight" style={{fontFamily:"Manrope"}}>How it works</h2>
        <p className="mt-2 max-w-2xl text-slate-600">Three simple steps to run a reverse image search anywhere on the web.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {mock.howItWorks.map((s) => (
          <Card key={s.step} className="transition-transform duration-200 hover:-translate-y-0.5">
            <CardHeader>
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-violet-600 text-white text-sm">{s.step}</span>
                {s.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">{s.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Screenshots() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-6 flex items-end justify-between">
        <h3 className="text-2xl font-extrabold" style={{fontFamily:"Manrope"}}>In action</h3>
        <span className="text-sm text-slate-500">Product screenshots</span>
      </div>
      <div className="relative">
        <Carousel className="w-full">
          <CarouselContent>
            {mock.screenshots.map((src, i) => (
              <CarouselItem key={src}>
                <div className="overflow-hidden rounded-xl border bg-white/60 shadow relative" style={{backdropFilter:"blur(12px)"}}>
                  <div className="aspect-[16/9] w-full relative">
                    <img referrerPolicy="no-referrer" crossOrigin="anonymous" src={src} alt={`Image Searcher screenshot ${i + 1}`} className="h-full w-full object-cover" onError={(e)=>{e.currentTarget.style.display='none';}} />
                    <div className="absolute inset-0 grid place-items-center bg-slate-50 text-slate-400">Screenshot preview</div>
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
    <section id="faq" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold tracking-tight" style={{fontFamily:"Manrope"}}>Frequently asked questions</h2>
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
    <section id="privacy" className="relative overflow-hidden py-16 text-white">
      <div className="absolute inset-0 animate-gradient-slow" style={{background:"linear-gradient(135deg, rgba(155,93,229,1) 0%, rgba(241,91,181,1) 100%)"}} />
      <div className="absolute -inset-x-32 -bottom-24 h-48 opacity-40" style={{background:"radial-gradient(600px 120px at 40% 0%, rgba(255,255,255,.6), transparent)"}} />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <h3 className="text-3xl font-extrabold" style={{fontFamily:"Manrope"}}>Install Image Searcher</h3>
            <p className="mt-2 max-w-2xl text-white/90">Selected images are sent only to the service you choose for searching. Review details in our privacy policy.</p>
          </div>
          <div className="flex items-center gap-3 md:justify-end">
            <Button size="lg" onClick={onAddToChrome} className="bg-white text-slate-900 hover:bg-white/90 shadow-[0_20px_60px_-15px_rgba(241,91,181,.55)]">
              Add to Chrome <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between">
        <BrandLogo withText={true} />
        <p className="text-xs text-slate-500">© {new Date().getFullYear()} Image Searcher. All rights reserved.</p>
        <div className="flex items-center gap-4 text-sm">
          <a className="hover:text-slate-900" href="#privacy">Privacy</a>
          <a className="hover:text-slate-900" href="#faq">FAQ</a>
          <a className="hover:text-slate-900" href="#features">Features</a>
        </div>
      </div>
    </footer>
  );
}
