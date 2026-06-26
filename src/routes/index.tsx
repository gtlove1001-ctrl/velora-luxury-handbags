import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, User, ShoppingBag, Instagram, ArrowRight, Plus } from "lucide-react";

import hero from "@/assets/hero.jpg";
import bagTote from "@/assets/bag-tote.jpg";
import bagHandle from "@/assets/bag-handle.jpg";
import bagMini from "@/assets/bag-mini.jpg";
import craft from "@/assets/craft.jpg";
import catTote from "@/assets/cat-tote.jpg";
import catCross from "@/assets/cat-cross.jpg";
import catMini from "@/assets/cat-mini.jpg";
import catTravel from "@/assets/cat-travel.jpg";
import catLimited from "@/assets/cat-limited.jpg";
import journal1 from "@/assets/journal-1.jpg";
import journal2 from "@/assets/journal-2.jpg";
import portrait1 from "@/assets/portrait-1.jpg";
import portrait2 from "@/assets/portrait-2.jpg";
import cta from "@/assets/cta.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VELORA — Quiet Luxury Leather Handbags" },
      { name: "description", content: "Handcrafted Italian leather handbags. Timeless silhouettes for the modern woman." },
      { property: "og:title", content: "VELORA — Quiet Luxury Leather Handbags" },
      { property: "og:description", content: "Handcrafted Italian leather. Timeless silhouettes. Made to last." },
    ],
  }),
  component: Index,
});

/* ---------------------------------------------------------------- */

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
};

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Collections", "Craftsmanship", "Journal", "About", "Contact"];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/75 backdrop-blur-md border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto grid max-w-[1480px] grid-cols-[1fr_auto_1fr] items-center px-6 py-5 md:px-10 md:py-6">
        <nav className="hidden items-center gap-9 text-[11px] tracking-[0.22em] uppercase md:flex">
          {links.slice(0, 3).map((l) => (
            <a key={l} href="#" className="text-foreground/80 hover:text-foreground transition-colors">
              {l}
            </a>
          ))}
        </nav>
        <button className="md:hidden p-1 -ml-1" aria-label="Menu">
          <span className="block h-px w-6 bg-foreground" />
          <span className="mt-1.5 block h-px w-6 bg-foreground" />
        </button>

        <a href="/" className="font-serif text-[26px] tracking-[0.42em] md:text-[28px] text-center">
          VELORA
        </a>

        <div className="flex items-center justify-end gap-5 text-foreground/80">
          <nav className="hidden items-center gap-9 text-[11px] tracking-[0.22em] uppercase md:flex">
            {links.slice(3).map((l) => (
              <a key={l} href="#" className="hover:text-foreground transition-colors">
                {l}
              </a>
            ))}
          </nav>
          <button aria-label="Search" className="hover:text-foreground transition-colors">
            <Search className="h-[18px] w-[18px]" strokeWidth={1.2} />
          </button>
          <button aria-label="Account" className="hidden hover:text-foreground transition-colors md:block">
            <User className="h-[18px] w-[18px]" strokeWidth={1.2} />
          </button>
          <button aria-label="Bag" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.2} />
            <span className="text-[11px] tracking-widest">(0)</span>
          </button>
        </div>
      </div>
    </header>
  );
}

function Marquee() {
  return (
    <div className="bg-charcoal text-ivory">
      <div className="mx-auto flex max-w-[1480px] items-center justify-between px-6 py-2.5 text-[10px] tracking-[0.28em] uppercase md:px-10">
        <span className="hidden md:inline">Complimentary shipping worldwide</span>
        <span className="mx-auto md:mx-0">Atelier Edition · Spring Twenty-Six</span>
        <span className="hidden md:inline">Book a private appointment</span>
      </div>
    </div>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 80]);

  return (
    <section className="relative pt-28 md:pt-32">
      <div className="mx-auto grid max-w-[1480px] grid-cols-1 gap-12 px-6 md:grid-cols-12 md:gap-10 md:px-10">
        <div className="md:col-span-5 md:pt-20 lg:pt-32">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="eyebrow text-foreground/60"
          >
            Spring · Twenty-Six
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif mt-8 text-[44px] leading-[1.02] tracking-[-0.01em] md:text-[68px] lg:text-[84px]"
          >
            Crafted for
            <br />
            timeless
            <br />
            <em className="italic text-bronze/90 font-light">elegance.</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-8 max-w-md text-[15px] leading-[1.8] text-foreground/70"
          >
            Quiet luxury, considered detail. Each VELORA piece is hand-finished
            in our Florence atelier from full-grain Italian leather — designed
            to live with you for decades.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            <a
              href="#collection"
              className="group inline-flex items-center gap-3 bg-charcoal px-8 py-4 text-[11px] uppercase tracking-[0.28em] text-ivory transition-all duration-500 hover:bg-bronze"
            >
              Explore Collection
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.2} />
            </a>
            <a
              href="#story"
              className="group relative text-[11px] uppercase tracking-[0.28em] text-foreground"
            >
              Our Story
              <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-100 bg-foreground transition-transform duration-500 group-hover:origin-left" />
            </a>
          </motion.div>
        </div>

        <div className="md:col-span-7 md:-mr-10">
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] overflow-hidden bg-sand md:aspect-[5/6]"
          >
            <motion.img
              src={hero}
              alt="Woman in cream coat carrying a black VELORA leather handbag"
              width={1024}
              height={1280}
              style={{ y }}
              className="absolute inset-0 h-[115%] w-full object-cover"
            />
            <div className="pointer-events-none absolute bottom-6 left-6 right-6 flex items-end justify-between text-[10px] uppercase tracking-[0.28em] text-ivory/90">
              <span>The Atelier Tote</span>
              <span>Nº 01 / 24</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* hero footer ribbon */}
      <div className="mx-auto mt-20 max-w-[1480px] border-y border-border/70 px-6 md:px-10">
        <div className="grid grid-cols-2 divide-y divide-border/70 md:grid-cols-4 md:divide-x md:divide-y-0">
          {[
            ["Made in Italy", "Florence atelier"],
            ["Full-grain leather", "Vegetable-tanned"],
            ["Lifetime repair", "Restored by hand"],
            ["Carbon neutral", "Shipped worldwide"],
          ].map(([t, s], i) => (
            <div key={t} className={`py-6 md:py-7 ${i % 2 === 0 ? "pr-6" : "pl-6"} md:px-8`}>
              <p className="font-serif text-lg italic text-foreground/90">{t}</p>
              <p className="mt-1.5 eyebrow text-foreground/55">{s}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const products = [
  { name: "Alma Tote", leather: "Vegetable-tanned calfskin", price: "€ 1,290", img: bagTote },
  { name: "Margaux Top Handle", leather: "Smooth nappa leather", price: "€ 1,690", img: bagHandle },
  { name: "Cira Crossbody", leather: "Pebbled ivory calfskin", price: "€ 980", img: bagMini },
];

function Collection() {
  return (
    <section id="collection" className="py-28 md:py-40">
      <div className="mx-auto max-w-[1480px] px-6 md:px-10">
        <motion.div {...fadeUp} className="mb-16 flex flex-col items-start justify-between gap-6 md:mb-24 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-foreground/55">The Signature Collection</p>
            <h2 className="font-serif mt-5 text-[40px] leading-[1.05] tracking-[-0.01em] md:text-[64px]">
              Three silhouettes,
              <br />
              <em className="italic font-light text-bronze">made to outlast trend.</em>
            </h2>
          </div>
          <a href="#" className="group inline-flex items-center gap-3 eyebrow text-foreground/80">
            View All Pieces
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5" strokeWidth={1.2} />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-3 md:gap-x-8">
          {products.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  width={900}
                  height={1100}
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 translate-y-2 px-5 pb-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <button className="flex w-full items-center justify-between bg-ivory/95 px-5 py-3.5 text-[10px] uppercase tracking-[0.28em] text-charcoal backdrop-blur">
                    Quick View
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.2} />
                  </button>
                </div>
                <span className="absolute left-4 top-4 eyebrow text-foreground/70">Nº 0{i + 1}</span>
              </div>
              <div className="mt-6 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl tracking-tight">{p.name}</h3>
                  <p className="mt-1.5 text-[12px] text-foreground/55">{p.leather}</p>
                </div>
                <p className="font-serif text-lg text-foreground/80">{p.price}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Craftsmanship() {
  return (
    <section id="story" className="bg-sand py-28 md:py-40">
      <div className="mx-auto grid max-w-[1480px] grid-cols-1 gap-14 px-6 md:grid-cols-12 md:gap-20 md:px-10">
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7"
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-stone md:aspect-[5/6]">
            <img
              src={craft}
              alt="Artisan hand-stitching premium leather"
              loading="lazy"
              width={1100}
              height={1300}
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div {...fadeUp} className="md:col-span-5 md:pt-20">
          <p className="eyebrow text-foreground/55">Craftsmanship</p>
          <h2 className="font-serif mt-5 text-[40px] leading-[1.06] tracking-[-0.01em] md:text-[56px]">
            One pair of hands,
            <br />
            <em className="italic font-light text-bronze">eighty hours.</em>
          </h2>
          <p className="mt-8 max-w-md text-[15px] leading-[1.8] text-foreground/70">
            Each VELORA bag is cut, edged and saddle-stitched by a single
            artisan inside our Florence workshop. We work only with full-grain
            Italian leathers, brass that ages quietly, and stitching strong
            enough to outlast its first owner.
          </p>

          <dl className="mt-12 divide-y divide-border/70">
            {[
              ["Italian full-grain leather", "Sourced from tanneries certified by Consorzio Vera Pelle."],
              ["Hand-finished stitching", "Saddle-stitched in waxed linen thread, the slowest way."],
              ["Solid brass hardware", "Untreated — designed to develop a quiet patina."],
              ["Built to last decades", "Restored, re-stitched and re-lined for life."],
            ].map(([t, d]) => (
              <div key={t} className="grid grid-cols-[auto_1fr] items-baseline gap-8 py-5">
                <dt className="font-serif text-lg italic text-foreground/90 md:w-56">{t}</dt>
                <dd className="text-[13px] leading-[1.7] text-foreground/60">{d}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="py-28 md:py-44">
      <div className="mx-auto max-w-[1480px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-20">
          <motion.div {...fadeUp} className="md:col-span-7">
            <p className="eyebrow text-foreground/55">Our Philosophy</p>
            <h2 className="font-serif mt-6 text-[44px] leading-[1.02] tracking-[-0.015em] md:text-[88px]">
              Beyond trends.
              <br />
              <em className="italic font-light text-bronze/90">Beyond time.</em>
            </h2>
          </motion.div>
          <motion.div {...fadeUp} className="md:col-span-5 md:pt-10">
            <p className="text-[15px] leading-[1.85] text-foreground/70">
              We were not founded to sell handbags. We exist to make a small
              number of considered objects, slowly, in a way that respects the
              women who carry them and the artisans who make them.
            </p>
            <p className="mt-6 text-[15px] leading-[1.85] text-foreground/70">
              Quiet, not silent. Refined, not restrained. Confident in its own
              measure.
            </p>
            <a href="#" className="group mt-10 inline-flex items-center gap-3 eyebrow">
              Read the manifesto
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5" strokeWidth={1.2} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const categories = [
  { name: "Totes", count: "12 pieces", img: catTote, span: "md:col-span-7 md:row-span-2" },
  { name: "Crossbody", count: "9 pieces", img: catCross, span: "md:col-span-5" },
  { name: "Mini Bags", count: "6 pieces", img: catMini, span: "md:col-span-5" },
  { name: "Travel", count: "5 pieces", img: catTravel, span: "md:col-span-6 md:row-span-2" },
  { name: "Limited Edition", count: "Atelier numbered", img: catLimited, span: "md:col-span-6" },
];

function Categories() {
  return (
    <section className="bg-sand py-28 md:py-40">
      <div className="mx-auto max-w-[1480px] px-6 md:px-10">
        <motion.div {...fadeUp} className="mb-14 max-w-2xl">
          <p className="eyebrow text-foreground/55">Explore</p>
          <h2 className="font-serif mt-5 text-[40px] leading-[1.05] tracking-[-0.01em] md:text-[56px]">
            A wardrobe of <em className="italic font-light text-bronze">leather.</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:auto-rows-[240px] md:gap-5">
          {categories.map((c, i) => (
            <motion.a
              key={c.name}
              href="#"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative block aspect-[4/5] overflow-hidden bg-stone md:aspect-auto ${c.span}`}
            >
              <img
                src={c.img}
                alt={c.name}
                loading="lazy"
                width={900}
                height={1200}
                className="h-full w-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-charcoal/0 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 md:p-7">
                <div className="text-ivory">
                  <h3 className="font-serif text-2xl md:text-3xl">{c.name}</h3>
                  <p className="mt-1 eyebrow text-ivory/70">{c.count}</p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/60 text-ivory transition-all duration-500 group-hover:bg-ivory group-hover:text-charcoal">
                  <ArrowRight className="h-4 w-4" strokeWidth={1.2} />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

const journalEntries = [
  {
    cat: "Field Notes",
    title: "Inside the Florence atelier where every VELORA is born.",
    img: journal2,
    read: "8 min read",
  },
  {
    cat: "Style Guide",
    title: "How to build a wardrobe of three bags — and only three.",
    img: journal1,
    read: "5 min read",
  },
];

function Journal() {
  return (
    <section className="py-28 md:py-40">
      <div className="mx-auto max-w-[1480px] px-6 md:px-10">
        <motion.div {...fadeUp} className="mb-16 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-foreground/55">The Journal</p>
            <h2 className="font-serif mt-5 text-[40px] leading-[1.05] tracking-[-0.01em] md:text-[56px]">
              Notes from the <em className="italic font-light text-bronze">atelier.</em>
            </h2>
          </div>
          <a href="#" className="hidden md:inline-flex group items-center gap-3 eyebrow">
            All Stories
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5" strokeWidth={1.2} />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
          {journalEntries.map((e, i) => (
            <motion.a
              key={e.title}
              href="#"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group block"
            >
              <div className="relative aspect-[5/4] overflow-hidden bg-sand">
                <img
                  src={e.img}
                  alt={e.title}
                  loading="lazy"
                  width={1100}
                  height={800}
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-6 flex items-center gap-4 text-[11px] uppercase tracking-[0.24em] text-foreground/55">
                <span>{e.cat}</span>
                <span className="h-px w-8 bg-border" />
                <span>{e.read}</span>
              </div>
              <h3 className="font-serif mt-4 max-w-lg text-2xl leading-[1.25] md:text-3xl">
                {e.title}
              </h3>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote:
      "I bought the Alma Tote three years ago. It has been to four cities, two weddings, and one rainstorm in Paris — and looks better for it.",
    name: "Eloise Marchand",
    role: "Editor-at-Large, Paris",
    img: portrait1,
  },
  {
    quote:
      "It is rare to find an object that quietly improves with use. VELORA understood that before I did.",
    name: "Sasha Iversen",
    role: "Architect, Copenhagen",
    img: portrait2,
  },
];

function Testimonials() {
  return (
    <section className="border-y border-border/70 bg-ivory py-28 md:py-36">
      <div className="mx-auto max-w-[1480px] px-6 md:px-10">
        <motion.div {...fadeUp} className="mb-16 max-w-2xl">
          <p className="eyebrow text-foreground/55">In Their Words</p>
          <h2 className="font-serif mt-5 text-[40px] leading-[1.05] tracking-[-0.01em] md:text-[56px]">
            Worn, carried, <em className="italic font-light text-bronze">lived in.</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-20">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-[120px_1fr] gap-8 md:grid-cols-[160px_1fr] md:gap-10"
            >
              <div className="aspect-[4/5] overflow-hidden bg-sand">
                <img src={t.img} alt={t.name} loading="lazy" width={800} height={1000} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-col justify-center">
                <blockquote className="font-serif text-xl italic leading-[1.35] text-foreground/85 md:text-2xl">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6">
                  <p className="text-[13px] tracking-wide text-foreground">{t.name}</p>
                  <p className="mt-1 eyebrow text-foreground/55">{t.role}</p>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const grid = [hero, catTote, journal1, bagHandle, catCross, craft, bagTote, catLimited];

function Gallery() {
  return (
    <section className="bg-sand py-28 md:py-36">
      <div className="mx-auto max-w-[1480px] px-6 md:px-10">
        <motion.div {...fadeUp} className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-foreground/55">@velora.atelier</p>
            <h2 className="font-serif mt-5 text-[34px] leading-[1.05] md:text-[48px]">
              From our world to yours.
            </h2>
          </div>
          <a href="#" className="group inline-flex items-center gap-3 eyebrow">
            <Instagram className="h-4 w-4" strokeWidth={1.2} />
            Follow
          </a>
        </motion.div>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
          {grid.map((src, i) => (
            <motion.a
              key={i}
              href="#"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, delay: (i % 4) * 0.06 }}
              className="group relative aspect-square overflow-hidden bg-stone"
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/20" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="relative h-[80vh] min-h-[560px] w-full">
        <img
          src={cta}
          alt="Woman in camel coat in stone corridor"
          loading="lazy"
          width={1600}
          height={912}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/35" />
        <div className="relative z-10 mx-auto flex h-full max-w-[1480px] flex-col justify-end px-6 pb-16 md:px-10 md:pb-24">
          <motion.div {...fadeUp} className="max-w-3xl text-ivory">
            <p className="eyebrow text-ivory/70">The Invitation</p>
            <h2 className="font-serif mt-6 text-[48px] leading-[1] tracking-[-0.01em] md:text-[112px]">
              Carry
              <br />
              <em className="italic font-light">confidence.</em>
            </h2>
            <p className="mt-8 max-w-md text-[15px] leading-[1.8] text-ivory/80">
              A new chapter of the VELORA collection has arrived. Discover the
              pieces designed to be carried, and kept, for a lifetime.
            </p>
            <a
              href="#collection"
              className="group mt-10 inline-flex items-center gap-3 border border-ivory/80 px-9 py-4 text-[11px] uppercase tracking-[0.28em] text-ivory transition-all duration-500 hover:bg-ivory hover:text-charcoal"
            >
              Discover the Collection
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.2} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const columns = [
    {
      title: "Maison",
      links: ["Our Story", "Craftsmanship", "Journal", "Sustainability", "Press"],
    },
    {
      title: "Boutique",
      links: ["Collections", "Made to Order", "Gift Cards", "Stores", "Private Appointments"],
    },
    {
      title: "Care",
      links: ["Shipping", "Returns", "Repairs", "Authenticate", "Contact"],
    },
  ];

  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1480px] px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <p className="eyebrow text-ivory/55">Letters from Florence</p>
            <h3 className="font-serif mt-5 text-3xl leading-[1.15] md:text-[40px]">
              Quiet stories,
              <br />
              <em className="italic text-bronze">monthly.</em>
            </h3>
            <form className="mt-8 flex max-w-md items-center border-b border-ivory/30 pb-3">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-transparent text-[13px] tracking-wide text-ivory placeholder:text-ivory/40 focus:outline-none"
              />
              <button type="submit" className="eyebrow shrink-0 text-ivory/80 hover:text-ivory">
                Subscribe
              </button>
            </form>
            <p className="mt-4 max-w-md text-[12px] leading-[1.7] text-ivory/50">
              By subscribing you agree to our privacy policy. Unsubscribe at any moment.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 md:col-span-7 md:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="eyebrow text-ivory/55">{col.title}</p>
                <ul className="mt-6 space-y-3 text-[13px] text-ivory/80">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="hover:text-ivory transition-colors">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 border-t border-ivory/15 pt-10">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <a href="/" className="font-serif text-2xl tracking-[0.42em]">VELORA</a>
            <div className="flex flex-wrap items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-ivory/60">
              <span>Florence · Paris · New York · Tokyo</span>
            </div>
            <div className="flex items-center gap-5 text-ivory/70">
              <a href="#" aria-label="Instagram" className="hover:text-ivory">
                <Instagram className="h-4 w-4" strokeWidth={1.2} />
              </a>
              <a href="#" className="text-[11px] uppercase tracking-[0.22em] hover:text-ivory">Pinterest</a>
              <a href="#" className="text-[11px] uppercase tracking-[0.22em] hover:text-ivory">Journal</a>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-4 text-[11px] text-ivory/45 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} VELORA Maison. Florence, Italy. All rights reserved.</p>
            <div className="flex flex-wrap gap-6 uppercase tracking-[0.22em]">
              <a href="#" className="hover:text-ivory">Privacy</a>
              <a href="#" className="hover:text-ivory">Terms</a>
              <a href="#" className="hover:text-ivory">Cookies</a>
              <a href="#" className="hover:text-ivory">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Marquee />
      <Nav />
      <main>
        <Hero />
        <Collection />
        <Craftsmanship />
        <Philosophy />
        <Categories />
        <Journal />
        <Testimonials />
        <Gallery />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
