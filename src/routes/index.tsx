import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Camera,
  Check,
  LockKeyhole,
  Sparkles,
  WandSparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import hero from "@/assets/hero-meadow.jpg";
import avatarEastAsian from "@/assets/avatar-east-asian.jpg";
import avatarMan from "@/assets/avatar-man.jpg";
import avatarWoman from "@/assets/avatar-preview.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Auri — AI Portraits, Made Personal" },
      {
        name: "description",
        content: "Create a portrait that feels unmistakably you. Auri turns one photo into a polished, studio-ready avatar.",
      },
      { property: "og:title", content: "Auri — AI Portraits, Made Personal" },
      {
        property: "og:description",
        content: "Create a portrait that feels unmistakably you with Auri's personal AI portrait studio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const portraitOptions = [
  { img: avatarWoman, name: "Maya", style: "Soft editorial" },
  { img: avatarMan, name: "Leo", style: "Modern studio" },
  { img: avatarEastAsian, name: "Aiko", style: "Natural light" },
] as const;

const looks = [
  { label: "Natural", filter: "portrait-tone-natural" },
  { label: "Editorial", filter: "portrait-tone-editorial" },
  { label: "Cinematic", filter: "portrait-tone-cinematic" },
] as const;

const steps = [
  { number: "01", title: "Choose a photo", text: "Start with a clear photo you already love." },
  { number: "02", title: "Find your look", text: "Explore thoughtful styles, light and mood." },
  { number: "03", title: "Make it yours", text: "Save a polished portrait, ready for anywhere." },
];

function Landing() {
  const [selectedAvatar, setSelectedAvatar] = useState(0);
  const [selectedLook, setSelectedLook] = useState("Editorial");
  const activePortrait = portraitOptions[selectedAvatar] ?? portraitOptions[0];
  const activeLook = looks.find((look) => look.label === selectedLook) ?? looks[0];

  return (
    <main className="landing-shell min-h-screen overflow-hidden bg-background font-marketing text-foreground">
      <section className="landing-hero relative isolate flex min-h-[92svh] items-center overflow-hidden lg:min-h-[84svh]">
        <img
          src={hero}
          alt="A quiet alpine meadow at sunset"
          width={1920}
          height={1088}
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover object-center"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-background/95 via-background/72 to-background/25" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-background/90 via-transparent to-background/35" />

        <header className="absolute inset-x-0 top-0 z-30 px-4 pt-5 md:px-8">
          <nav className="mx-auto flex max-w-7xl items-center justify-between gap-5 rounded-full border border-foreground/10 bg-background/45 px-4 py-2.5 shadow-2xl shadow-background/20 backdrop-blur-2xl md:px-6">
            <Link to="/" className="flex shrink-0 items-center gap-2.5 text-lg font-semibold tracking-tight">
              <span className="grid size-8 place-items-center rounded-full border border-primary/25 bg-primary/10 text-primary">
                <Sparkles className="size-4" />
              </span>
              Auri<span className="text-primary">.</span>
            </Link>
            <div className="hidden items-center gap-8 text-sm text-foreground/70 md:flex">
              <a href="#portraits" className="transition-colors hover:text-foreground">Portraits</a>
              <a href="#details" className="transition-colors hover:text-foreground">The details</a>
              <a href="#process" className="transition-colors hover:text-foreground">How it works</a>
            </div>
            <Button asChild size="sm" className="h-9 rounded-full bg-primary px-5 font-semibold text-primary-foreground shadow-lg shadow-primary/15 hover:bg-primary/90">
              <Link to="/studio">Open studio <ArrowRight className="ml-1 size-4" /></Link>
            </Button>
          </nav>
        </header>

        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-12 pt-28 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:pb-16 lg:pt-28">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-background/35 px-3.5 py-2 text-xs font-medium text-foreground/85 backdrop-blur-xl">
              <span className="size-1.5 rounded-full bg-primary shadow-[0_0_14px_var(--primary)]" />
              A personal portrait studio, powered by AI
            </div>
            <h1 className="max-w-[720px] text-6xl font-medium leading-[0.93] tracking-normal sm:text-7xl lg:text-8xl">
              A portrait that feels <span className="font-editorial italic text-primary">unmistakably you.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-foreground/75 sm:text-lg">
              From one photo to the portrait you’ve been looking for. Thoughtful styles, beautiful light, and you at the center of it all.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="h-12 rounded-full bg-primary px-6 text-primary-foreground shadow-xl shadow-primary/20 hover:bg-primary/90">
                <Link to="/studio">Create your portrait <ArrowRight className="ml-1 size-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 rounded-full border-foreground/20 bg-background/25 px-5 text-foreground backdrop-blur-xl hover:bg-background/45">
                <a href="#portraits"><Camera className="mr-2 size-4" /> Explore portraits</a>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-foreground/70">
              <span className="inline-flex items-center gap-2"><Check className="size-3.5 text-primary" /> One photo to begin</span>
              <span className="inline-flex items-center gap-2"><Check className="size-3.5 text-primary" /> Your style, your call</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[470px] lg:ml-auto">
            <div aria-hidden className="absolute -inset-x-5 inset-y-10 rounded-[50%] bg-primary/10 blur-3xl" />
            <figure className="relative overflow-hidden rounded-md border border-foreground/15 bg-card shadow-2xl shadow-background/50">
              <div className="relative aspect-[0.88] overflow-hidden">
                <img
                  src={activePortrait.img}
                  alt={`${activePortrait.name}, a sample Auri portrait`}
                  className={`size-full object-cover object-center transition duration-500 ${activeLook.filter}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-background/20" />
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-background/45 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground backdrop-blur-xl">
                    <Sparkles className="size-3.5 text-primary" /> Auri Studio
                  </span>
                  <span className="rounded-full border border-foreground/15 bg-background/45 px-3 py-2 text-[10px] font-medium text-foreground/85 backdrop-blur-xl">Portrait preview</span>
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
                  <div>
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/65">{activeLook.label} portrait</p>
                    <p className="text-2xl font-medium tracking-normal text-foreground">{activePortrait.name}</p>
                  </div>
                  <span className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-foreground/15 bg-background/40 px-3 py-2 text-[10px] text-foreground/85 backdrop-blur-xl">
                    <span className="size-1.5 rounded-full bg-primary" /> Studio ready
                  </span>
                </figcaption>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-foreground/10 bg-card/80 px-4 py-3.5 backdrop-blur-xl sm:px-5">
                <div className="flex items-center gap-1.5" aria-label="Choose a sample portrait">
                  {portraitOptions.map((portrait, index) => (
                    <Button
                      key={portrait.name}
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={`Preview ${portrait.name}`}
                      aria-pressed={selectedAvatar === index}
                      onClick={() => setSelectedAvatar(index)}
                      className={`size-9 overflow-hidden rounded-full border p-0 transition ${selectedAvatar === index ? "border-primary ring-2 ring-primary/25" : "border-foreground/15 opacity-65 hover:opacity-100"}`}
                    >
                      <img src={portrait.img} alt="" className="size-full object-cover" />
                    </Button>
                  ))}
                </div>
                <div className="flex items-center gap-1 rounded-full border border-foreground/10 bg-background/35 p-1" aria-label="Choose portrait mood">
                  {looks.map((look) => (
                    <Button
                      key={look.label}
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-pressed={selectedLook === look.label}
                      onClick={() => setSelectedLook(look.label)}
                      className={`h-7 rounded-full px-2.5 text-[10px] ${selectedLook === look.label ? "bg-foreground/10 text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                    >
                      {look.label}
                    </Button>
                  ))}
                </div>
              </div>
            </figure>
            <div className="absolute -left-5 top-1/3 hidden items-center gap-2 rounded-full border border-foreground/15 bg-background/55 px-3.5 py-2.5 text-xs text-foreground shadow-xl backdrop-blur-2xl sm:flex lg:-left-12">
              <LockKeyhole className="size-3.5 text-primary" /> Made for you, always
            </div>
          </div>
        </div>

        <a href="#portraits" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground/60 transition-colors hover:text-foreground md:flex">
          Discover Auri <ArrowDown className="size-3.5" />
        </a>
      </section>

      <section id="portraits" className="border-t border-foreground/10 bg-background px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Portrait directions</p>
              <h2 className="max-w-2xl text-4xl font-medium leading-tight sm:text-5xl">Different worlds.<br /><span className="font-editorial italic text-primary">Still unmistakably you.</span></h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">From softly lit and natural to modern and expressive, find a portrait that feels right for where you’re headed.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {portraitOptions.map((portrait, index) => (
              <article key={portrait.name} className="group relative overflow-hidden rounded-md border border-foreground/10 bg-card">
                <img
                  src={portrait.img}
                  alt={`${portrait.name} in a ${portrait.style.toLowerCase()} portrait`}
                  loading="lazy"
                  className="aspect-[0.94] w-full object-cover transition duration-700 group-hover:scale-[1.025]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/45 to-transparent px-5 pb-5 pt-20 sm:px-6 sm:pb-6">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">{portrait.style}</p>
                      <h3 className="mt-1 text-xl font-medium">{portrait.name}</h3>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedAvatar(index);
                        document.getElementById("details")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="rounded-full border-foreground/20 bg-background/35 text-foreground backdrop-blur-xl hover:bg-background/65"
                    >
                      Preview <ArrowRight className="ml-1 size-3.5" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="details" className="border-t border-foreground/10 bg-surface-muted/40 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 grid gap-5 md:mb-14 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">The Auri difference</p>
              <h2 className="max-w-2xl text-4xl font-medium leading-tight sm:text-5xl">Beautifully considered.<br /><span className="font-editorial italic text-primary">Never overdone.</span></h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">A little studio magic, with the details that make the portrait feel like yours.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-12">
            <article className="relative min-h-[330px] overflow-hidden rounded-md border border-foreground/10 bg-card md:col-span-7 md:min-h-[420px]">
              <img src={avatarEastAsian} alt="A softly lit portrait example" loading="lazy" className="absolute inset-0 size-full object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/25 to-background/5" />
              <div className="absolute bottom-0 left-0 max-w-lg p-6 sm:p-8">
                <span className="mb-4 inline-flex size-10 items-center justify-center rounded-full border border-foreground/15 bg-background/30 text-primary backdrop-blur-xl"><WandSparkles className="size-4" /></span>
                <h3 className="text-2xl font-medium sm:text-3xl">Light that knows what to do.</h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-foreground/75">Balanced, flattering light brings out the details that make every portrait feel considered.</p>
              </div>
            </article>

            <article className="flex min-h-[250px] flex-col justify-between rounded-md border border-foreground/10 bg-card p-6 sm:p-8 md:col-span-5">
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-full border border-primary/20 bg-primary/10 text-primary"><Sparkles className="size-4" /></span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">01 / Personal</span>
              </div>
              <div>
                <h3 className="text-2xl font-medium">Your style, not a template.</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">Choose a mood, explore a new direction, and keep the details that feel like you.</p>
              </div>
            </article>

            <article className="flex min-h-[250px] flex-col justify-between rounded-md border border-foreground/10 bg-card p-6 sm:p-8 md:col-span-5">
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-full border border-primary/20 bg-primary/10 text-primary"><LockKeyhole className="size-4" /></span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">02 / Yours</span>
              </div>
              <div>
                <h3 className="text-2xl font-medium">Private by design.</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">Your photos stay yours. Nothing is shared without your say.</p>
              </div>
            </article>

            <article className="relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-md border border-foreground/10 bg-card p-6 sm:p-8 md:col-span-7">
              <div aria-hidden className="absolute -right-10 -top-14 size-64 rounded-full border border-primary/10 bg-primary/5 blur-2xl" />
              <div className="relative flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-full border border-primary/20 bg-primary/10 text-primary"><Camera className="size-4" /></span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">03 / Effortless</span>
              </div>
              <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div>
                  <h3 className="text-2xl font-medium">A studio, minus the studio.</h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">Start with one photo. Shape the look. Keep a portrait ready for wherever life takes you.</p>
                </div>
                <Button asChild variant="outline" className="shrink-0 rounded-full border-foreground/15 bg-background/30 text-foreground hover:bg-background/60">
                  <Link to="/studio">Try the studio <ArrowRight className="ml-1 size-4" /></Link>
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="process" className="border-t border-foreground/10 bg-background px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Simple by nature</p>
              <h2 className="text-4xl font-medium leading-tight sm:text-5xl">Three small steps.<br /><span className="font-editorial italic text-primary">One very you portrait.</span></h2>
            </div>
            <Button asChild size="lg" className="h-12 w-fit rounded-full bg-primary px-6 text-primary-foreground shadow-lg shadow-primary/15 hover:bg-primary/90">
              <Link to="/studio">Make yours <ArrowRight className="ml-1 size-4" /></Link>
            </Button>
          </div>
          <div className="grid gap-0 border-y border-foreground/10 md:grid-cols-3">
            {steps.map((step, index) => (
              <article key={step.number} className={`py-7 md:py-8 ${index > 0 ? "border-t border-foreground/10 md:border-l md:border-t-0 md:pl-8" : "md:pr-8"} ${index < steps.length - 1 ? "md:pr-8" : ""}`}>
                <p className="font-editorial text-4xl italic text-primary">{step.number}</p>
                <h3 className="mt-5 text-xl font-medium">{step.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 lg:px-12 lg:pb-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-md border border-foreground/10 bg-card px-6 py-14 text-center sm:px-10 sm:py-20">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_oklab,var(--primary)_18%,transparent),transparent_58%)]" />
          <div className="relative mx-auto max-w-2xl">
            <span className="mx-auto mb-5 grid size-11 place-items-center rounded-full border border-primary/25 bg-primary/10 text-primary"><Sparkles className="size-5" /></span>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Your turn</p>
            <h2 className="text-4xl font-medium leading-tight sm:text-5xl">Meet the portrait you’ve been looking for.</h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-muted-foreground">Begin with one photo. Leave with a look that feels like you.</p>
            <Button asChild size="lg" className="mt-8 h-12 rounded-full bg-primary px-7 text-primary-foreground shadow-lg shadow-primary/15 hover:bg-primary/90">
              <Link to="/studio">Create your portrait <ArrowRight className="ml-1 size-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-foreground/10 px-5 py-7 text-sm text-muted-foreground sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
          <Link to="/" className="font-semibold text-foreground">Auri<span className="text-primary">.</span></Link>
          <span>© 2026 Auri. Made with care.</span>
          <Link to="/studio" className="transition-colors hover:text-foreground">Open studio <ArrowRight className="ml-1 inline size-3.5" /></Link>
        </div>
      </footer>
    </main>
  );
}