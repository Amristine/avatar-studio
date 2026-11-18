import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Camera, Download, Palette, ShieldCheck, Sparkles, Star, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import hero from "@/assets/hero-landing.jpg";
import avatarEastAsian from "@/assets/avatar-east-asian.jpg";
import avatarMan from "@/assets/avatar-man.jpg";
import avatarWoman from "@/assets/avatar-preview.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Auri — Beautiful AI Avatars in Seconds" },
      { name: "description", content: "Turn one photo into stunning, studio-quality AI avatars. Simple, private and beautifully designed." },
      { property: "og:title", content: "Auri — Beautiful AI Avatars in Seconds" },
      { property: "og:description", content: "Turn one photo into stunning, studio-quality AI avatars." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: Camera, title: "One photo is enough", text: "Upload a single selfie and Auri handles lighting, framing and detail." },
  { icon: Palette, title: "Dozens of styles", text: "Editorial, cinematic, soft pastel, professional — switch looks instantly." },
  { icon: Zap, title: "Ready in seconds", text: "No waiting rooms. Preview changes live as you tweak them." },
  { icon: ShieldCheck, title: "Private by design", text: "Your photos stay yours. Nothing is shared without your say." },
];

const gallery = [
  { img: avatarWoman, name: "Maya", style: "Editorial" },
  { img: avatarMan, name: "Leo", style: "Studio" },
  { img: avatarEastAsian, name: "Aiko", style: "Soft light" },
];

const steps = [
  { n: "01", title: "Upload", text: "Pick a clear photo of yourself." },
  { n: "02", title: "Style", text: "Choose a look, background and mood." },
  { n: "03", title: "Download", text: "Export a crisp portrait, ready to share." },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-border/60 bg-background/60 px-5 py-2.5 shadow-sm backdrop-blur-xl">
          <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="grid size-7 place-items-center rounded-full bg-primary text-primary-foreground"><Sparkles className="size-4" /></span>
            Auri
          </Link>
          <div className="hidden gap-7 text-sm text-muted-foreground md:flex">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#gallery" className="hover:text-foreground">Gallery</a>
            <a href="#how" className="hover:text-foreground">How it works</a>
          </div>
          <Button asChild size="sm" className="rounded-full"><Link to="/studio">Open studio</Link></Button>
        </nav>
      </header>

      <section className="relative flex min-h-[100svh] items-center overflow-hidden">
        <img src={hero} alt="Portrait transforming into an AI avatar with glowing light particles" width={1920} height={1088} className="absolute inset-0 size-full object-cover object-[70%_center]" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pt-24">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
              <Sparkles className="size-3.5 text-primary" /> New: cinematic styles
            </span>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
              You, beautifully<br /><span className="text-primary">reimagined.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground md:text-xl">Turn a single photo into studio-quality AI avatars. Effortless, private and made to feel like magic.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-full px-7 text-base shadow-lg"><Link to="/studio">Create your avatar <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full bg-background/60 px-7 text-base backdrop-blur"><a href="#gallery">See examples</a></Button>
            </div>
            <div className="mt-10 flex items-center gap-3 text-sm text-muted-foreground">
              <div className="flex -space-x-2">
                {gallery.map((g) => <img key={g.name} src={g.img} alt="" className="size-8 rounded-full border-2 border-background object-cover" />)}
              </div>
              <span className="flex items-center gap-1"><Star className="size-4 fill-primary text-primary" /> Loved by 40,000+ creators</span>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-6 py-28">
        <h2 className="max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">Everything you need. Nothing you don't.</h2>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-border/60 bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <span className="grid size-11 place-items-center rounded-2xl bg-secondary text-primary"><Icon className="size-5" /></span>
              <h3 className="mt-5 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="gallery" className="bg-secondary/50 py-28">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Made with Auri</h2>
          <p className="mt-3 text-muted-foreground">Real looks, created in seconds.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {gallery.map((g) => (
              <figure key={g.name} className="group relative overflow-hidden rounded-[2rem] shadow-lg">
                <img src={g.img} alt={`${g.name} avatar in ${g.style} style`} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
                <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl bg-background/70 px-4 py-3 backdrop-blur-xl">
                  <span className="font-medium">{g.name}</span>
                  <span className="text-xs text-muted-foreground">{g.style}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-6xl px-6 py-28">
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Three taps to a new you.</h2>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="rounded-3xl border border-border/60 bg-card p-8">
              <span className="text-sm font-semibold text-primary">{s.n}</span>
              <h3 className="mt-4 text-2xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-28">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-primary px-8 py-20 text-center text-primary-foreground shadow-xl">
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Your best portrait is one photo away.</h2>
          <p className="mx-auto mt-4 max-w-lg opacity-80">Start free. No sign-up needed to try the studio.</p>
          <Button asChild size="lg" variant="secondary" className="mt-9 h-12 rounded-full px-8 text-base"><Link to="/studio"><Download /> Start creating</Link></Button>
        </div>
      </section>

      <footer className="border-t border-border/60 py-10 text-center text-sm text-muted-foreground">© 2026 Auri. Crafted with care.</footer>
    </div>
  );
}
