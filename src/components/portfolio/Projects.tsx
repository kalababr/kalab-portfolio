import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Project = {
  title: string;
  blurb: string;
  tags: string[];
  span: string;
  hue: string;
  live?: string;
  github?: string;
  details: string;
};

const PROJECTS: Project[] = [
  {
    title: "Lumen Analytics",
    blurb: "Realtime product analytics dashboard with fast queries over millions of rows.",
    tags: ["Next.js", "Postgres", "TypeScript"],
    span: "md:col-span-2 md:row-span-2",
    hue: "264",
    live: "#", github: "#",
    details: "Built the dashboard, query layer and streaming charts. Virtualized tables, live filters, and a tiny query DSL.",
  },
  {
    title: "Drift",
    blurb: "Realtime collaborative whiteboard for distributed teams.",
    tags: ["React", "WebSocket", "Node"],
    span: "md:col-span-1",
    hue: "200",
    live: "#",
    details: "Multi-cursor canvas with offline-first sync and presence. Owned frontend + sync engine.",
  },
  {
    title: "Halcyon Studio",
    blurb: "Interactive 3D product configurator for an e-commerce brand.",
    tags: ["Three.js", "R3F", "GLSL"],
    span: "md:col-span-1",
    hue: "300",
    github: "#",
    details: "Custom shaders, lighting setup and compressed textures. Hits 60fps on mid-tier laptops.",
  },
  {
    title: "Postcard",
    blurb: "Send beautifully typeset letters from your phone — web + mobile.",
    tags: ["React Native", "Stripe", "Postgres"],
    span: "md:col-span-1",
    hue: "30",
    live: "#",
    details: "Designed the brand and shipped the app solo. Crossed 5k users in the first months.",
  },
  {
    title: "Ember CLI",
    blurb: "A tiny open-source CLI that turns markdown into a static portfolio.",
    tags: ["Node", "OSS"],
    span: "md:col-span-1",
    hue: "10",
    github: "#",
    details: "Zero-config, themeable and fast. A weekend project that picked up traction on GitHub.",
  },
];

function ProjectCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const isBig = p.span.includes("row-span-2");
  return (
    <button
      onClick={onOpen}
      className={`project-card group relative ${p.span} flex flex-col overflow-hidden rounded-2xl hairline bg-card text-left transition-transform duration-500 hover:-translate-y-1.5`}
      data-cursor="hover"
    >
      {/* hover glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100 z-10"
        style={{
          background: `radial-gradient(600px circle at var(--mx,50%) var(--my,50%), oklch(0.62 0.22 ${p.hue} / 0.18), transparent 40%)`,
        }}
      />

      {/* image — grows to fill space, text always pinned to bottom */}
      <div
        className={`relative w-full overflow-hidden flex-1`}
        style={{
          background: `linear-gradient(135deg, oklch(0.22 0.06 ${p.hue}), oklch(0.14 0.02 ${p.hue}))`,
          minHeight: isBig ? "340px" : "140px",
        }}
      >
        <div
          className="absolute inset-0 opacity-50 transition-transform duration-700 group-hover:scale-110"
          style={{ background: `radial-gradient(circle at 30% 30%, oklch(0.62 0.22 ${p.hue} / 0.6), transparent 60%)` }}
        />
      </div>

      {/* text — always at bottom, fixed height */}
      <div className="relative z-10 flex-shrink-0 p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight md:text-xl">{p.title}</h3>
          <span className="text-accent transition-transform group-hover:translate-x-1">→</span>
        </div>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{p.blurb}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span key={t} className="rounded-full hairline px-2.5 py-1 text-[11px] text-muted-foreground">
              {t}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}

export function Projects() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Project | null>(null);

  useEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
        opacity: 0,
        x: 80,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
    }, root);

    const onMove = (e: MouseEvent) => {
      document.querySelectorAll<HTMLElement>(".project-card").forEach((card) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <section id="projects" ref={root} className="relative mx-auto max-w-7xl px-6 py-32 md:px-12">
      <div className="mb-16 flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">03 — Selected work</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-6xl">
            Things I shipped.
          </h2>
        </div>
        <p className="hidden max-w-xs text-right text-sm text-muted-foreground md:block">
          A curated slice — full case studies on request.
        </p>
      </div>

      <div className="grid auto-rows-[280px] grid-cols-1 gap-4 md:grid-cols-3">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.title} p={p} onOpen={() => setOpen(p)} />
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <div className="absolute inset-0 bg-background/80 backdrop-blur-md" />
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl hairline bg-card p-8 md:p-12"
            >
              <button
                onClick={() => setOpen(null)}
                className="absolute right-4 top-4 rounded-full hairline px-3 py-1 text-xs text-muted-foreground hover:text-foreground"
              >
                close ✕
              </button>
              <div className="flex flex-wrap gap-2">
                {open.tags.map((t) => (
                  <span key={t} className="rounded-full hairline px-2.5 py-1 text-[11px] text-muted-foreground">{t}</span>
                ))}
              </div>
              <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-5xl">{open.title}</h3>
              <p className="mt-4 text-lg text-muted-foreground">{open.blurb}</p>
              <p className="mt-6 leading-relaxed">{open.details}</p>
              <div className="mt-8 flex gap-3">
                {open.live && (
                  <a href={open.live} className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:bg-accent hover:text-accent-foreground transition-colors">
                    Live ↗
                  </a>
                )}
                {open.github && (
                  <a href={open.github} className="rounded-full hairline px-5 py-2.5 text-sm hover:border-accent transition-colors">
                    GitHub ↗
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
