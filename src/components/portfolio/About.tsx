import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import kalabPhoto from "@/assets/kalab.jpg";

const TICKER = [
  "Full-Stack", "Clean Code", "Fast Delivery", "Problem Solver",
  "Design × Engineering", "TypeScript", "React", "Node", "Three.js",
];

export function About() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 768px)").matches);
  }, []);

  const lines = [
    "I'm Kalab — a Computer Science graduate and full-stack engineer who builds clean, fast software.",
    "Three years shipping real products: web apps, APIs, and a few things that scaled past my expectations.",
    "I care about the small details — the kind users feel but never see.",
  ];

  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-32 md:px-12">
      <div className="mb-16 flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">01 — About</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-6xl">
            Designer who codes.<br />
            <span className="text-muted-foreground">Engineer who designs.</span>
          </h2>
        </div>
      </div>

      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl hairline bg-card">
          <img
            src={kalabPhoto}
            alt="Kalab Abraham"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        </div>

        <div>
          <div className="space-y-5 text-xl leading-relaxed text-foreground/90 md:text-2xl">
            {lines.map((l, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {l}
              </motion.p>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 text-sm">
            {[
              { k: "3+", v: "Years" },
              { k: "20+", v: "Projects" },
              { k: "B.Sc.", v: "Computer Science" },
            ].map((s) => (
              <div key={s.v} className="rounded-xl hairline p-4">
                <div className="text-2xl font-semibold">{s.k}</div>
                <div className="text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* marquee */}
      <div className="relative mt-20 overflow-hidden border-y border-border py-6">
        <div className="marquee text-3xl font-semibold uppercase tracking-tight md:text-5xl">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="px-8 text-muted-foreground">
              {t} <span className="text-accent">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}