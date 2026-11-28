import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Camera, Download, Palette, ShieldCheck, Sparkles, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import hero from "@/assets/hero-meadow.jpg";
import avatarEastAsian from "@/assets/avatar-east-asian.jpg";
import avatarMan from "@/assets/avatar-man.jpg";
import avatarWoman from "@/assets/avatar-preview.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Auri — Create Your AI Avatar" },
      { name: "description", content: "Transform a photo into a polished AI portrait. Explore different styles and create an avatar that feels like you." },
      { property: "og:title", content: "Auri — Create Your AI Avatar" },
      { property: "og:description", content: "Turn a photo into a portrait that feels like you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: Camera, title: "Start with one photo", text: "Choose a photo and let Auri turn it into a fresh portrait." },
  { icon: Palette, title: "Find your style", text: "Explore creative, cinematic and professional portrait looks." },
  { icon: Zap, title: "Create in a few steps", text: "Choose your look, make your portrait and preview the result." },
  { icon: ShieldCheck, title: "Your photos, your choice", text: "You stay in control of the photos you choose to upload and share." },
];

const gallery = [
  { img: avatarWoman, name: "Maya", style: "Editorial" },
  { img: avatarMan, name: "Leo", style: "Studio" },
  { img: avatarEastAsian, name: "Aiko", style: "Soft light" },
];

const steps = [
  { n: "01", title: "Add a photo", text: "Choose a clear photo to use as your starting point." },
  { n: "02", title: "Choose a look", text: "Pick a style and make it your own." },
  { n: "03", title: "Save your portrait", text: "Preview your result and download your new avatar." },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-5">
        <nav className="flex w-full max-w-2xl items-center justify-between gap-6 rounded-full border border-border/50 bg-background/70 py-2 pl-5 pr-2 shadow-lg backdrop-blur-xl">
          <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="grid size-6 place-items-center rounded-full bg-primary text-primary-foreground"><Sparkles className="size-3.5" /></span>
            Auri
          </Link>
          <div className="hidden gap-6 text-sm text-muted-foreground md:flex">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#gallery" className="hover:text-foreground">Examples</a>
            <a href="#how" className="hover:text-foreground">How it works</a>
          </div>
          <Button asChild size="sm" className="rounded-full bg-foreground px-5 text-background hover:bg-foreground/90"><Link to="/studio">Open studio</Link></Button>
        </nav>
      </header>

      <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden text-center">
        <img src={hero} alt="Alpine valley meadow with wildflowers at golden hour" width={1920} height={1088} className="absolute inset-0 size-full object-cover object-bottom" />
        <div className="absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-background/80 via-background/30 to-transparent" />
        <div className="relative -mt-24 px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border/50 bg-background/70 px-3 py-1 text-xs font-medium backdrop-blur">
            Meet Auri — your AI portrait studio
          </span>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-foreground md:text-7xl">A new look. Still you.</h1>
          <p className="mx-auto mt-5 max-w-md text-lg text-foreground/80">Turn a single photo into a portrait with personality.<br />Explore styles. Find your look. Make it yours.</p>
          <div className="mt-8 flex items-center justify-center gap-6">
            <Button asChild size="lg" className="h-11 rounded-full bg-background px-6 text-foreground shadow-xl hover:bg-background/90"><Link to="/studio">Create your avatar <ArrowRight /></Link></Button>
            <a href="#gallery" className="text-sm font-medium text-foreground hover:opacity-70">Explore examples</a>
          </div>
        </div>
        <a href="#features" className="absolute bottom-8 rounded-full border border-background/30 bg-foreground/30 px-4 py-1.5 text-[11px] tracking-[0.3em] text-background backdrop-blur">SCROLL ↓</a>
      </section>

      <div className="relative overflow-hidden">
        <img src={hero} alt="" aria-hidden className="absolute inset-0 size-full scale-110 object-cover opacity-60 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background/80" />
        <div className="pointer-events-none absolute -left-32 top-40 size-96 rounded-full bg-primary/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 top-[55%] size-[28rem] rounded-full bg-accent/40 blur-3xl" />

        <div className="relative">
          <section id="features" className="mx-auto max-w-6xl px-6 py-28">
            <span className="inline-flex rounded-full border border-background/60 bg-background/40 px-3 py-1 text-xs font-medium backdrop-blur-xl">The Auri experience</span>
            <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">Your photo is the beginning. Your style makes it yours.</h2>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {features.map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-[1.75rem] border border-background/60 bg-background/35 p-6 shadow-[0_8px_32px_-8px_color-mix(in_oklab,var(--foreground)_18%,transparent)] backdrop-blur-2xl backdrop-saturate-150 transition duration-300 hover:-translate-y-1 hover:bg-background/50">
                  <span className="grid size-12 place-items-center rounded-2xl border border-background/70 bg-background/60 text-primary shadow-sm backdrop-blur"><Icon className="size-5" /></span>
                  <h3 className="mt-5 font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-foreground/70">{text}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="gallery" className="mx-auto max-w-6xl px-6 py-20">
            <div className="rounded-[2.5rem] border border-background/60 bg-background/30 p-6 shadow-2xl backdrop-blur-2xl backdrop-saturate-150 md:p-10">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Auri, in every style</h2>
                  <p className="mt-3 text-foreground/70">A few of the looks you can explore.</p>
                </div>
                <Button asChild variant="outline" className="rounded-full border-background/70 bg-background/50 backdrop-blur"><Link to="/studio">Create your own <ArrowRight /></Link></Button>
              </div>
              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {gallery.map((g) => (
                  <figure key={g.name} className="group relative overflow-hidden rounded-[2rem] border border-background/60 shadow-xl">
                    <img src={g.img} alt={`${g.name} avatar in ${g.style} style`} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
                    <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl border border-background/50 bg-background/45 px-4 py-3 backdrop-blur-xl backdrop-saturate-150">
                      <span className="font-medium">{g.name}</span>
                      <span className="rounded-full bg-background/60 px-2.5 py-0.5 text-xs text-foreground/70">{g.style}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <section id="how" className="mx-auto max-w-6xl px-6 py-28">
            <h2 className="text-center text-4xl font-semibold tracking-tight md:text-5xl">From photo to portrait in three steps.</h2>
            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {steps.map((s) => (
                <div key={s.n} className="relative overflow-hidden rounded-[1.75rem] border border-background/60 bg-background/35 p-8 shadow-lg backdrop-blur-2xl backdrop-saturate-150">
                  <span className="absolute -right-2 -top-6 text-8xl font-semibold text-foreground/5">{s.n}</span>
                  <span className="inline-grid size-10 place-items-center rounded-full bg-foreground text-sm font-semibold text-background">{s.n}</span>
                  <h3 className="mt-5 text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-foreground/70">{s.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="px-6 pb-20">
            <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-background/40 shadow-2xl">
              <img src={hero} alt="" aria-hidden className="absolute inset-0 size-full object-cover" />
              <div className="relative m-3 rounded-[2rem] border border-background/50 bg-background/30 px-8 py-20 text-center backdrop-blur-xl md:m-6">
                <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Ready to see a different side of you?</h2>
                <p className="mx-auto mt-4 max-w-lg text-foreground/75">Bring one photo. Explore a new portrait style with Auri.</p>
                <Button asChild size="lg" className="mt-9 h-12 rounded-full bg-foreground px-8 text-base text-background hover:bg-foreground/90"><Link to="/studio"><Download /> Create your avatar</Link></Button>
              </div>
            </div>
          </section>

          <footer className="mx-auto mb-8 max-w-fit rounded-full border border-background/60 bg-background/40 px-6 py-3 text-center text-sm text-foreground/70 backdrop-blur-xl">© 2026 Auri. Made for your next look.</footer>
        </div>
      </div>
    </div>
  );
}
