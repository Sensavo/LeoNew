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
        <EngineCompare />
        <Showcase />
        <FAQAccordion />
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
          <Button variant="ghost" className="hidden sm:inline-flex text-slate-700 hover:bg-slate-100" onClick={onOpenVideo}>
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
            <Badge className="bg-slate-900 text-white">New</Badge>
            <span className="brand-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs"><Zap className="h-3.5 w-3.5 opacity-80" /> 2‑click workflow</span>
            <span className="brand-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs"><Layers className="h-3.5 w-3.5 opacity-80" /> 30+ engines</span>
          </div>
          <h1 className="font-extrabold tracking-tight text-[44px] md:text-[56px] leading-[1.05] text-slate-900" style={{fontFamily:"Manrope, ui-sans-serif"}}>
            Discover, verify, and explore with Image Searcher
          </h1>
          <p className="mt-5 max-w-xl text-slate-600 text-lg">{mock.hero}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button size="lg" onClick={onAddToChrome} className="h-12 px-6 bg-[#4F90F1] text-white hover:bg-[#3d7fe3] rounded-full shadow-none">Add to Chrome <ExternalLink className="h-5 w-5" /></Button>
            <Button size="lg" variant="outline" onClick={onOpenVideo} className="h-12 px-6 rounded-full border-slate-300 text-slate-700 hover:bg-slate-100"><Play className="h-5 w-5" /> Watch tutorial</Button>
          </div>
        </div>
        <div className="relative reveal">
          <DeviceFrame>
            <div className="grid gap-3">
              <h4 className="text-sm font-semibold text-slate-800">Quick launch engines</h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {mock.engines.slice(0,6).map((e) => (
                  <label key={e} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-slate-50">
                    <input type="checkbox" defaultChecked className="accent-[#7c3aed]" />
                    <span>{e}</span>
                  </label>
                ))}
              </div>
              <Button className="rounded-full bg-[#4F90F1] hover:bg-[#3d7fe3] text-white mt-2">Run reverse search</Button>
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
    <section id="how" className="brand-section">
      <div className="mx-auto max-w-6xl px-6 py-16 reveal">
        <div className="mb-6">
          <h3 className="text-[28px] font-extrabold" style={{fontFamily:"Manrope"}}>How it works</h3>
          <p className="text-slate-700">Three simple steps to run a reverse image search anywhere on the web.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="relative rounded-2xl border bg-white p-6 soft-shadow transition-transform hover:-translate-y-0.5 reveal">
                <div className="flex items-start gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[rgba(155,93,229,.12)] text-[#7c3aed]">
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
              <div className="mb-3 grid h-10 w-10 place-items-center rounded-full bg-[rgba(155,93,229,.12)] text-[#7c3aed]"><Icon className="h-5 w-5" /></div>
              <h4 className="font-bold">{title}</h4>
              <p className="text-sm text-slate-600 mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EngineCompare() {
  return (
    <section className="section-alt-2">
      <div className="mx-auto max-w-6xl px-6 py-16 reveal">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-[28px] font-extrabold" style={{fontFamily:"Manrope"}}>Compare leading engines</h3>
        </div>
        <EngineTabs />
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
          <a className="text-[#7c3aed] hover:underline text-sm" href="#faq">See FAQ</a>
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

function FAQAccordion() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-20 reveal">
      <div className="mb-6 text-center">
        <h2 className="text-[36px] font-extrabold tracking-tight" style={{fontFamily:"Manrope"}}>Frequently asked</h2>
        <p className="text-slate-600">Answers to common questions about Image Searcher.</p>
      </div>
      <div className="rounded-2xl border bg-white p-2 soft-shadow">
        <Accordion type="single" collapsible className="w-full">
          {mock.faqs.map((f, idx) => (
            <AccordionItem key={idx} value={`faq-${idx}`}>
              <AccordionTrigger className="text-left text-[16px] font-semibold hover:no-underline rounded-md px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b5de5] focus-visible:ring-offset-2 focus-visible:ring-offset-white">
                {f.q}
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-slate-600 text-sm leading-relaxed px-2">{f.a}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function PrimaryCTA({ onAddToChrome }) {
  return (
    <section id="privacy" className="py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-2xl border bg-white p-0 soft-shadow reveal">
          <div className="grid items-stretch gap-0 md:grid-cols-[1.4fr_1fr]">
            {/* Left: copy */}
            <div className="p-10">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs brand-chip">Fast install</div>
              <h3 className="text-3xl font-extrabold" style={{fontFamily:"Manrope"}}>Install Image Searcher</h3>
              <p className="mt-3 max-w-2xl text-slate-600">Reverse image search across 30+ engines. Verify sources, trace origins and find better matches.</p>
              <div className="mt-6 flex items-center gap-3">
                <Button size="lg" onClick={onAddToChrome} className="h-12 px-7 bg-[#7c3aed] text-white hover:bg-[#6b2fd1] rounded-full">Add to Chrome <ChevronRight className="h-5 w-5" /></Button>
                <Button variant="ghost" className="rounded-full text-[#7c3aed] hover:bg-[rgba(155,93,229,.08)]">Learn more</Button>
              </div>
            </div>
            {/* Right: small illustration */}
            <div className="relative overflow-hidden border-t md:border-t-0 md:border-l p-6 bg-gradient-to-br from-[#f8f5ff] to-[#fff0f7]">
              <div className="absolute -right-10 -bottom-16 h-56 w-56 rounded-full brand-gradient opacity-40 blur-2xl" />
              <div className="absolute right-6 top-6 h-16 w-16 rounded-xl brand-gradient opacity-70" />
              <div className="relative z-10 mt-6 md:mt-10">
                <div className="rounded-xl border bg-white/70 p-4 backdrop-blur-sm soft-shadow">
                  <div className="mb-2 h-2 w-20 rounded-full bg-[rgba(155,93,229,.25)]" />
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-16 rounded-lg bg-[rgba(155,93,229,.10)]" />
                    <div className="h-16 rounded-lg bg-[rgba(241,91,181,.10)]" />
                    <div className="h-16 rounded-lg bg-[rgba(155,93,229,.10)]" />
                  </div>
                  <div className="mt-3 h-2 w-28 rounded-full bg-[rgba(155,93,229,.25)]" />
                </div>
              </div>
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
