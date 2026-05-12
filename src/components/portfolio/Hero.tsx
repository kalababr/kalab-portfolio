import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMagnetic } from "@/lib/animations/useMagnetic";
import { ThemeToggle } from "@/components/portfolio/ThemeToggle";

const ParticleField = lazy(() => import("@/components/three/ParticleField"));

gsap.registerPlugin(ScrollTrigger);

const PHRASE = "I build things people actually use.";

function Typewriter() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= PHRASE.length) return;
    const id = setTimeout(() => setN(n + 1), 38);
    return () => clearTimeout(id);
  }, [n]);
  return (
    <span className="inline-flex items-center">
      {PHRASE.slice(0, n)}
      <span className="ml-1 inline-block h-[1em] w-[2px] bg-accent animate-pulse" />
    </span>
  );
}

export function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const ctaRef = useMagnetic<HTMLAnchorElement>(0.4, 100);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 768px)").matches);
  }, []);

  useEffect(() => {
    if (!root.current || !inner.current) return;
    const ctx = gsap.context(() => {
      gsap.to(inner.current, {
        opacity: 0,
        scale: 0.92,
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[100svh] w-full overflow-hidden">
      {/* glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, oklch(0.62 0.22 264 / 0.55), transparent 60%)",
          animation: "var(--animate-pulse-glow)",
        }}
      />
      {/* particles */}
      {!isMobile && (
        <Suspense fallback={null}>
          <div className="absolute inset-0">
            <ParticleField />
          </div>
        </Suspense>
      )}

      {/* grain overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]" aria-hidden
        style={{ backgroundImage: "radial-gradient(var(--foreground) 1px, transparent 1px)", backgroundSize: "3px 3px" }} />

      <nav className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12">
        <a href="#" className="font-semibold tracking-tight">
          <span className="text-accent">●</span> KAL.AB
        </a>
          <div className="hidden gap-8 text-sm text-muted-foreground md:flex items-center">
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
            <a href="#skills" className="hover:text-foreground transition-colors">Skills</a>
            <a href="#projects" className="hover:text-foreground transition-colors">Work</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
            <ThemeToggle />
          </div>
      </nav>

      <div ref={inner} className="relative z-10 mx-auto flex h-[calc(100svh-96px)] max-w-6xl flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full hairline px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" /> CS Grad · 3 yrs experience · Open to work
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className="font-display font-semibold leading-[0.95] tracking-tight"
          style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)" }}
        >
          Kalab <span className="italic text-accent">Abraham</span>
        </motion.h1>

        <p className="mt-6 text-lg text-muted-foreground md:text-xl">
          <Typewriter />
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-10 flex items-center gap-4"
        >
          <a
            ref={ctaRef}
            href="#projects"
            className="group relative inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            See the work
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            or get in touch
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        scroll
      </div>
    </section>
  );
}
