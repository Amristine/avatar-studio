import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Camera, Check, LockKeyhole, Palette, Sparkles, WandSparkles, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import hero from "@/assets/hero-meadow.jpg";
import avatarEastAsian from "@/assets/avatar-east-asian.jpg";
import avatarMan from "@/assets/avatar-man.jpg";
import avatarWoman from "@/assets/avatar-preview.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Auri — Your photo, reimagined" },
      { name: "description", content: "Create polished AI portraits from a single photo. Choose your style, shape the scene and make a portrait that feels like you." },
      { property: "og:title", content: "Auri — Your photo, reimagined" },
      { property: "og:description", content: "Create polished portraits from a single photo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: Camera, number: "01", title: "Start with one photo", text: "Choose a portrait you already love. Auri gives you a beautiful place to begin." },
  { icon: Palette, number: "02", title: "Find your own look", text: "Explore natural, editorial and cinematic styles, then set the scene your way." },
  { icon: Zap, number: "03", title: "Make it yours", text: "See your choices come together in a live preview, ready to save when you are." },
];

const gallery = [
  { img: avatarWoman, name: "Maya", style: "Soft editorial", tone: "bg-[#f1d9d1]" },
  { img: avatarMan, name: "Leo", style: "Modern studio", tone: "bg-[#dce7ee]" },
  { img: avatarEastAsian, name: "Aiko", style: "Natural light", tone: "bg-[#e4e9dc]" },
];

function Landing() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f8fafb] text-[#172b3a] selection:bg-sky-200">
      <header className="absolute inset-x-0 top-0 z-30 px-5 pt-5 sm:px-8">
        <nav className="mx-auto flex h-[68px] max-w-7xl items-center justify-between rounded-2xl border border-white/70 bg-white/75 px-5 shadow-[0_8px_32px_rgba(24,54,75,0.07)] backdrop-blur-xl sm:px-7">
          <Link to="/" className="flex items-center gap-2.5 text-[21px] font-semibold tracking-[-0.06em] text-[#18364b]">
            <span className="grid size-9 place-items-center rounded-xl bg-[#dff1fa] text-[#287da7]"><Sparkles size={18} /></span>
            auri<span className="-ml-2 text-[#56a9d1]">.</span>
          </Link>
          <div className="hidden items-center gap-9 text-[13px] font-medium text-[#647887] md:flex">
            <a href="#experience" className="transition hover:text-[#1b729d]">The experience</a>
            <a href="#gallery" className="transition hover:text-[#1b729d]">Inspiration</a>
            <a href="#how-it-works" className="transition hover:text-[#1b729d]">How it works</a>
          </div>
          <Button asChild className="h-10 rounded-xl bg-[#1e739b] px-5 text-sm font-medium text-white shadow-[0_5px_14px_rgba(30,115,155,0.2)] hover:bg-[#185f82]">
            <Link to="/studio">Open studio <ArrowRight className="ml-1.5 size-4" /></Link>
          </Button>
        </nav>
      </header>

      <section className="relative isolate flex min-h-[760px] items-center overflow-hidden bg-[#e8f3f7] pt-28 sm:min-h-[820px]">
        <img src={hero} alt="Sunlit meadow in a peaceful mountain landscape" width={1920} height={1088} className="absolute inset-0 -z-20 size-full object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#f4f8f7]/95 via-[#f4f8f7]/80 to-[#f4f8f7]/15" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#f8fafb]/65 via-transparent to-white/20" />
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 pb-24 pt-12 lg:grid-cols-[1.02fr_0.98fr] lg:px-10">
          <div className="max-w-[620px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/65 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#397d9e] shadow-sm backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-[#5aaf91]" /> A more personal kind of portrait
            </div>
            <h1 className="mt-7 text-[clamp(3.4rem,7vw,6.1rem)] font-semibold leading-[0.99] tracking-[-0.075em] text-[#17364a]">
              Your photo.<br />A whole new <span className="font-serif font-normal italic tracking-[-0.065em] text-[#328ab5]">perspective.</span>
            </h1>
            <p className="mt-7 max-w-[470px] text-base leading-8 text-[#4c6574] sm:text-lg">
              Turn a favourite photo into a portrait that feels unmistakably you. Explore beautiful styles, refine the details and make it yours.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" className="h-13 rounded-xl bg-[#1e739b] px-7 text-[14px] font-semibold text-white shadow-[0_9px_24px_rgba(30,115,155,0.22)] hover:bg-[#185f82]">
                <Link to="/studio">Create your portrait <ArrowRight className="ml-2 size-4" /></Link>
              </Button>
              <a href="#gallery" className="inline-flex h-12 items-center gap-2 px-3 text-sm font-semibold text-[#31586d] transition hover:text-[#1e739b]">
                Explore the looks <span aria-hidden="true">↘</span>
              </a>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-medium text-[#587080]">
              <span className="inline-flex items-center gap-2"><Check size={14} className="text-[#398f78]" /> Simple to use</span>
              <span className="inline-flex items-center gap-2"><LockKeyhole size={13} className="text-[#398f78]" /> Your photos stay private</span>
              <span className="inline-flex items-center gap-2"><Sparkles size={13} className="text-[#398f78]" /> Made to feel like you</span>
            </div>
          </div>

          <div className="relative mx-auto hidden w-full max-w-[510px] lg:block">
            <div className="absolute -left-12 top-16 size-40 rounded-full bg-[#c4e3ef]/70 blur-3xl" />
            <div className="absolute -right-8 bottom-4 size-48 rounded-full bg-[#f1d9c8]/70 blur-3xl" />
            <div className="relative rotate-[2deg] rounded-[2rem] border border-white/80 bg-white/65 p-3 shadow-[0_28px_90px_rgba(33,67,83,0.2)] backdrop-blur-xl">
              <div className="relative overflow-hidden rounded-[1.45rem] bg-[#dce9ed]">
                <img src={avatarWoman} alt="Example Auri portrait with soft natural styling" width={896} height={1120} className="aspect-[4/4.6] w-full object-cover object-center" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#132e3b]/70 to-transparent px-6 pb-6 pt-20 text-white">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">A new point of view</p>
                  <p className="mt-1 text-2xl font-medium tracking-tight">A little more you.</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-12 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-[0_12px_35px_rgba(33,67,83,0.13)] backdrop-blur-xl">
              <span className="grid size-9 place-items-center rounded-xl bg-[#e3f3f8] text-[#287da7]"><WandSparkles size={17} /></span>
              <span><span className="block text-xs font-semibold text-[#244357]">Your style, your way</span><span className="mt-0.5 block text-[10px] text-[#718694]">A portrait made personal</span></span>
            </div>
            <div className="absolute -right-5 top-12 rounded-xl border border-white/80 bg-white/85 px-3.5 py-2.5 text-[11px] font-semibold text-[#397d9e] shadow-lg backdrop-blur-xl">✦ Studio-inspired looks</div>
          </div>
        </div>
        <a href="#experience" aria-label="Scroll to explore" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#557080] md:flex"><span className="h-px w-8 bg-[#8ba7b5]" /> Discover Auri <span className="h-px w-8 bg-[#8ba7b5]" /></a>
      </section>

      <section id="experience" className="relative px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 border-b border-[#dfe8ec] pb-12 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div><p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#398bb3]">The Auri experience</p><h2 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-[#1c3b4f] sm:text-5xl">A portrait should feel like <span className="font-serif font-normal italic text-[#398bb3]">you.</span></h2></div>
            <p className="max-w-xl text-sm leading-7 text-[#687d89] md:justify-self-end md:text-base">No complicated tools or endless settings. Just a thoughtful, simple way to explore how you want to be seen.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {features.map(({ icon: Icon, number, title, text }) => (
              <article key={number} className="group rounded-[1.5rem] border border-[#e2eaee] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#b8dce9] hover:shadow-[0_18px_45px_rgba(39,91,117,0.08)] sm:p-8">
                <div className="flex items-center justify-between"><span className="grid size-12 place-items-center rounded-2xl bg-[#eaf5f9] text-[#328ab5] transition group-hover:bg-[#d9edf5]"><Icon size={21} /></span><span className="text-xs font-semibold tracking-[0.15em] text-[#a6b7c0]">{number}</span></div>
                <h3 className="mt-8 text-xl font-semibold tracking-tight text-[#244357]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#71838e]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="bg-[#edf4f6] px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#398bb3]">A little inspiration</p><h2 className="mt-4 text-4xl font-semibold tracking-[-0.055em] text-[#1c3b4f] sm:text-5xl">Different looks. <span className="font-serif font-normal italic text-[#398bb3]">Same you.</span></h2><p className="mt-4 text-sm leading-7 text-[#6b808c]">A glimpse of the portraits you can create with Auri.</p></div>
            <Button asChild variant="outline" className="h-11 rounded-xl border-[#cbdde5] bg-white px-5 text-[#315d75] hover:bg-[#f8fcfd]"><Link to="/studio">Make your own <ArrowRight className="ml-2 size-4" /></Link></Button>
          </div>
          <div className="mt-11 grid gap-5 sm:grid-cols-3">
            {gallery.map((item, index) => (
              <figure key={item.name} className="group relative overflow-hidden rounded-[1.5rem] bg-white p-2.5 shadow-[0_12px_35px_rgba(35,74,94,0.07)]">
                <div className={`overflow-hidden rounded-[1.1rem] ${item.tone}`}><img src={item.img} alt={`${item.name} portrait in ${item.style.toLowerCase()} style`} loading="lazy" width={896} height={1120} className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.035]" /></div>
                <figcaption className="flex items-center justify-between px-3 pb-2 pt-4"><span><span className="block text-sm font-semibold text-[#27465a]">{item.name}</span><span className="mt-1 block text-xs text-[#8496a0]">Portrait study 0{index + 1}</span></span><span className="rounded-full bg-[#edf6f9] px-3 py-1.5 text-[10px] font-semibold text-[#397d9e]">{item.style}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="px-6 py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="max-w-md"><p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#398bb3]">A simple process</p><h2 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-[#1c3b4f] sm:text-5xl">Three steps. <span className="font-serif font-normal italic text-[#398bb3]">Your portrait.</span></h2><p className="mt-5 text-sm leading-7 text-[#71838e]">Start with a photo, make a few choices and save the result. That's all there is to it.</p><Button asChild className="mt-8 h-12 rounded-xl bg-[#1e739b] px-6 text-white hover:bg-[#185f82]"><Link to="/studio">Try the studio <ArrowRight className="ml-2 size-4" /></Link></Button></div>
          <div className="divide-y divide-[#e2eaee] border-y border-[#e2eaee]">
            {[{ n: "01", title: "Choose your photo", text: "Upload a clear portrait or start with one of the examples." }, { n: "02", title: "Make it yours", text: "Pick a style and background, then give your portrait a name." }, { n: "03", title: "Save your favourite", text: "Preview the result and export your portrait when it feels right." }].map((step) => (
              <div key={step.n} className="grid grid-cols-[54px_1fr] gap-5 py-7 sm:grid-cols-[70px_1fr] sm:gap-7"><span className="pt-1 font-serif text-2xl italic text-[#69a9c5]">{step.n}</span><div><h3 className="text-lg font-semibold text-[#27465a]">{step.title}</h3><p className="mt-2 text-sm leading-7 text-[#71838e]">{step.text}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#dcecf2] px-7 py-16 text-center sm:rounded-[2.5rem] sm:px-12 sm:py-24">
          <div className="absolute -left-20 -top-28 size-72 rounded-full bg-white/55 blur-3xl" /><div className="absolute -bottom-32 -right-16 size-80 rounded-full bg-[#a9d6e8]/60 blur-3xl" />
          <div className="relative mx-auto max-w-2xl"><span className="mx-auto grid size-12 place-items-center rounded-2xl border border-white/80 bg-white/65 text-[#328ab5]"><Sparkles size={21} /></span><h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.06em] text-[#1c3b4f] sm:text-5xl">Ready to see yourself <span className="font-serif font-normal italic text-[#328ab5]">differently?</span></h2><p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#5f7785] sm:text-base">Your next favourite portrait might be closer than you think.</p><Button asChild size="lg" className="mt-8 h-12 rounded-xl bg-[#1e739b] px-7 text-white shadow-lg shadow-[#1e739b]/15 hover:bg-[#185f82]"><Link to="/studio">Create your portrait <ArrowRight className="ml-2 size-4" /></Link></Button></div>
        </div>
      </section>

      <footer className="border-t border-[#e4ecef] px-6 py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-[#8496a0] sm:flex-row">
          <Link to="/" className="text-lg font-semibold tracking-[-0.06em] text-[#31566c]">auri<span className="text-[#56a9d1]">.</span></Link>
          <span>Portraits with a little more personality.</span>
          <span>© 2026 Auri. Made with care.</span>
        </div>
      </footer>
    </main>
  );
}
