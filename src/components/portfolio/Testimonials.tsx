import { motion } from "framer-motion";

const QUOTES = [
  { q: "Kalab ships faster than teams twice his size — without cutting corners.", n: "Maya Chen", r: "CTO", c: "Northwind" },
  { q: "Rare engineer who actually thinks about how the user feels.", n: "Daniel Park", r: "Head of Design", c: "Postcard" },
  { q: "Turned a six-month roadmap into a six-week launch.", n: "Sara Iqbal", r: "Founder", c: "Drift" },
  { q: "Pixel-perfect, performance-perfect. We rehire him every chance we get.", n: "Tom Becker", r: "PM", c: "Halcyon" },
  { q: "One of the sharpest junior-to-mid engineers I've worked with.", n: "Lia Moreau", r: "VP Eng", c: "Lumen" },
];

const LOGOS = ["Northwind", "Postcard", "Drift", "Halcyon", "Lumen", "Ember", "Atlas", "Vista"];

export function Testimonials() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-32 md:px-12">
      <div className="mb-12">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">04 — Reviews</p>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-6xl">
          People I've worked with.
        </h2>
      </div>

      <div className="-mx-6 overflow-x-auto px-6 pb-4 md:-mx-12 md:px-12" style={{ scrollbarWidth: "thin" }}>
        <div className="flex w-max gap-4">
          {QUOTES.map((t, i) => (
            <motion.figure
              key={t.n}
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              className="w-[340px] flex-shrink-0 rounded-2xl hairline bg-card p-6 md:w-[420px]"
            >
              <div className="text-3xl text-accent leading-none">"</div>
              <blockquote className="mt-2 text-lg leading-relaxed">{t.q}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-accent/20 hairline" />
                <div className="text-sm">
                  <div className="font-medium">{t.n}</div>
                  <div className="text-muted-foreground">{t.r} · {t.c}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      <div className="relative mt-16 overflow-hidden border-y border-border py-6">
        <div className="marquee text-2xl font-medium uppercase tracking-tight md:text-3xl">
          {[...LOGOS, ...LOGOS].map((l, i) => (
            <span key={i} className="px-10 text-muted-foreground/70">{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
