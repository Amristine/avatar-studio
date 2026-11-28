import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Camera,
  Check,
  LockKeyhole,
  Palette,
  Sparkles,
  WandSparkles,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import avatarEastAsian from "@/assets/avatar-east-asian.jpg";
import avatarMan from "@/assets/avatar-man.jpg";
import avatarWoman from "@/assets/avatar-preview.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Auri — Your portrait, reimagined" },
      { name: "description", content: "Create polished, studio-quality AI portraits from a single photo with Auri." },
      { property: "og:title", content: "Auri — Your portrait, reimagined" },
      { property: "og:description", content: "Create polished, studio-quality AI portraits from a single photo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: Camera, title: "Start with one photo", text: "A clear selfie is all you need. Auri takes care of the finishing touches." },
  { icon: Palette, title: "Find your look", text: "Move between natural, editorial and cinematic styles in a few clicks." },
  { icon: Zap, title: "A faster creative flow", text: "See your choices come together in a live portrait preview." },
  { icon: LockKeyhole, title: "Made to feel private", text: "Your portrait stays in your hands. Export it when it feels right." },
];

const portraits = [
  { image: avatarWoman, name: "Maya Chen", style: "Editorial" },
  { image: avatarMan, name: "Alex Rivera", style: "Studio light" },
  { image: avatarEastAsian, name: "Hana Park", style: "Soft natural" },
];

function Landing() {
  return (
    <div className="auri-landing min-h-screen overflow-hidden bg-background text-foreground">
      <header className="landing-header sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-2.5 text-[21px] font-semibold tracking-[-0.06em]">
            <span className="grid size-9 place-items-center rounded-xl bg-foreground text-background"><Sparkles size={17} /></span>
            auri<span className="-ml-2 text-primary">.</span>
          </Link>
          <div className="hidden items-center gap-9 text-[13px] font-medium text-muted-foreground md:flex">
            <a href="#features" className="transition hover:text-foreground">Features</a>
            <a href="#inspiration" className="transition hover:text-foreground">Inspiration</a>
            <a href="#how-it-works" className="transition hover:text-foreground">How it works</a>
          </div>
          <Button asChild className="h-10 rounded-full px-5 text-[13px] shadow-sm">
            <Link to="/studio">Open studio <ArrowRight size={15} /></Link>
          </Button>
        </nav>
      </header>

      <main>
        <section className="relative mx-auto grid min-h-[690px] max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8 lg:py-24">
          <div className="relative z-10 max-w-[570px]">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground shadow-sm">
              <span className="size-1.5 rounded-full bg-primary" />
              A MORE PERSONAL KIND OF PORTRAIT
            </div>
            <h1 className="text-[clamp(3.5rem,7vw,6.4rem)] font-semibold leading-[0.98] tracking-[-0.075em]">
              Your portrait,<br /><span className="text-primary">reimagined.</span>
            </h1>
            <p className="mt-7 max-w-[440px] text-[16px] leading-7 text-muted-foreground sm:text-[18px] sm:leading-8">
              A studio-quality portrait starts with one photo. Find a style that feels like you, make it yours, and take it anywhere.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" className="h-[52px] rounded-full px-7 text-sm shadow-[0_10px_28px_-12px_var(--primary)]">
                <Link to="/studio">Create your portrait <ArrowRight size={16} /></Link>
              </Button>
              <a href="#inspiration" className="inline-flex h-12 items-center gap-2 px-2 text-[13px] font-semibold text-foreground transition hover:text-primary">
                Explore the looks <span aria-hidden="true">↘</span>
              </a>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-border pt-6 text-[11px] font-medium text-muted-foreground">
              <span className="inline-flex items-center gap-2"><Check size={14} className="text-primary" /> No design skills needed</span>
              <span className="inline-flex items-center gap-2"><LockKeyhole size={13} className="text-primary" /> Private by design</span>
            </div>
          </div>

          <div className="hero-art relative mx-auto w-full max-w-[650px]">
            <div className="absolute -right-10 top-10 size-64 rounded-full bg-primary/10 blur-[90px]" />
            <div className="absolute -bottom-12 left-0 size-64 rounded-full bg-[oklch(0.88_0.07_225/0.55)] blur-[90px]" />
            <div className="relative grid grid-cols-[1fr_0.78fr] items-center gap-3 sm:gap-5">
              <figure className="hero-portrait-main relative overflow-hidden rounded-[28px] border border-white/70 bg-[#e8e6e2] p-2 shadow-[0_28px_80px_-32px_rgba(27,31,45,0.32)] sm:rounded-[34px] sm:p-3">
                <img src={avatarWoman} alt="Editorial AI portrait example" width={896} height={1120} className="aspect-[0.79] w-full rounded-[21px] object-cover sm:rounded-[26px]" />
                <figcaption className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-2xl border border-white/50 bg-white/75 px-4 py-3 backdrop-blur-xl sm:inset-x-6 sm:bottom-6">
                  <span><span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#777780]">AURI PORTRAIT</span><span className="mt-0.5 block text-sm font-semibold text-[#20212a]">The editorial look</span></span>
                  <span className="grid size-8 place-items-center rounded-full bg-[#252631] text-white"><Sparkles size={14} /></span>
                </figcaption>
              </figure>
              <div className="flex flex-col gap-3 sm:gap-5">
                <figure className="relative -translate-y-5 overflow-hidden rounded-[24px] border border-white/70 bg-white p-2 shadow-[0_20px_55px_-28px_rgba(27,31,45,0.3)] sm:rounded-[30px] sm:p-2.5">
                  <img src={avatarMan} alt="Studio AI portrait example" width={896} height={1120} className="aspect-[0.88] w-full rounded-[18px] object-cover sm:rounded-[23px]" />
                  <figcaption className="px-1 pb-1 pt-3 text-[11px] font-semibold text-foreground">Studio light <span className="ml-1 font-normal text-muted-foreground">01</span></figcaption>
                </figure>
                <figure className="relative translate-x-2 overflow-hidden rounded-[24px] border border-white/70 bg-white p-2 shadow-[0_20px_55px_-28px_rgba(27,31,45,0.3)] sm:rounded-[30px] sm:p-2.5">
                  <img src={avatarEastAsian} alt="Soft natural AI portrait example" width={896} height={1120} className="aspect-[0.88] w-full rounded-[18px] object-cover sm:rounded-[23px]" />
                  <figcaption className="px-1 pb-1 pt-3 text-[11px] font-semibold text-foreground">Soft natural <span className="ml-1 font-normal text-muted-foreground">02</span></figcaption>
                </figure>
              </div>
            </div>
            <div className="absolute -bottom-7 left-2 inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/95 px-4 py-2.5 text-[11px] font-semibold text-foreground shadow-xl backdrop-blur-xl sm:left-8">
              <span className="grid size-6 place-items-center rounded-full bg-primary/10 text-primary"><WandSparkles size={13} /></span>
              Made to look like you
            </div>
          </div>
        </section>

        <section id="features" className="border-y border-border/70 bg-card/65">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
            <div className="max-w-[560px]">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">A LITTLE MORE YOU</p>
              <h2 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-5xl">The details make<br />the portrait.</h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">A thoughtful set of tools to help you shape a portrait that feels considered, not overdone.</p>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map(({ icon: Icon, title, text }, index) => (
                <article key={title} className="feature-card rounded-[22px] border border-border/80 bg-background p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-[14px] bg-primary/10 text-primary"><Icon size={19} /></span>
                    <span className="text-[10px] font-semibold tracking-[0.14em] text-muted-foreground/70">0{index + 1}</span>
                  </div>
                  <h3 className="mt-8 text-[15px] font-semibold tracking-tight">{title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="inspiration" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">A FEW DIRECTIONS</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">Different moods.<br className="sm:hidden" /> Same you.</h2>
            </div>
            <Button asChild variant="outline" className="h-11 rounded-full border-border px-5 text-xs">
              <Link to="/studio">Try a style <ArrowRight size={14} /></Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {portraits.map((portrait, index) => (
              <figure key={portrait.name} className="portrait-showcase group relative overflow-hidden rounded-[24px] border border-border bg-card p-2 shadow-sm">
                <img src={portrait.image} alt={`${portrait.style} portrait example`} loading="lazy" width={896} height={1120} className="aspect-[0.88] w-full rounded-[18px] object-cover transition duration-700 group-hover:scale-[1.025]" />
                <figcaption className="flex items-center justify-between px-3 pb-3 pt-4">
                  <span><span className="block text-[13px] font-semibold">{portrait.name}</span><span className="mt-1 block text-[11px] text-muted-foreground">{portrait.style}</span></span>
                  <span className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition group-hover:border-primary group-hover:text-primary"><ArrowRight size={15} /></span>
                </figcaption>
                <span className="absolute left-5 top-5 rounded-full border border-white/50 bg-white/75 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#34343b] backdrop-blur-md">Look 0{index + 1}</span>
              </figure>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="bg-[#20232d] text-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:py-24">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b9b5ff]">SIMPLE BY DESIGN</p>
              <h2 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-5xl">Three steps.<br />One very you portrait.</h2>
              <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">No complicated controls or endless tweaking. Just a clear, considered creative flow.</p>
              <Button asChild className="mt-8 h-12 rounded-full bg-white px-6 text-sm text-[#20232d] hover:bg-white/90">
                <Link to="/studio">Open your studio <ArrowRight size={15} /></Link>
              </Button>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { n: "01", title: "Choose a photo", text: "Start with a clear portrait or try one of the examples." },
                { n: "02", title: "Make it yours", text: "Pick a mood, background and name for your look." },
                { n: "03", title: "Take it with you", text: "Export your finished portrait in high resolution." },
              ].map((step) => (
                <article key={step.n} className="rounded-[20px] border border-white/10 bg-white/[0.045] p-5">
                  <span className="text-[11px] font-semibold tracking-[0.15em] text-[#b9b5ff]">{step.n}</span>
                  <h3 className="mt-9 text-[15px] font-semibold">{step.title}</h3>
                  <p className="mt-2 text-[12px] leading-6 text-white/55">{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="relative overflow-hidden rounded-[30px] bg-primary px-7 py-14 text-center text-primary-foreground sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute -left-16 -top-28 size-72 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-48 -right-12 size-96 rounded-full border border-white/10" />
            <span className="relative inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em]"><Sparkles size={12} /> Your next favourite portrait</span>
            <h2 className="relative mx-auto mt-6 max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.06em] sm:text-6xl">A fresh perspective looks good on you.</h2>
            <p className="relative mx-auto mt-5 max-w-md text-sm leading-7 text-primary-foreground/75">Bring one photo. Leave with a portrait that feels like you.</p>
            <Button asChild size="lg" className="relative mt-8 h-12 rounded-full bg-white px-7 text-sm text-[#252631] shadow-lg hover:bg-white/90">
              <Link to="/studio">Create your portrait <ArrowRight size={15} /></Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-7 text-[11px] text-muted-foreground sm:px-8">
          <Link to="/" className="text-base font-semibold tracking-[-0.06em] text-foreground">auri<span className="text-primary">.</span></Link>
          <span>Thoughtfully made for your best angles. © 2026 Auri.</span>
          <Link to="/studio" className="font-semibold text-foreground transition hover:text-primary">Go to studio <ArrowRight className="ml-1 inline" size={12} /></Link>
        </div>
      </footer>
    </div>
  );
}
