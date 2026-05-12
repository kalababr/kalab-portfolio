import { Suspense, lazy, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SkillsSphere = lazy(() => import("@/components/three/SkillsSphere"));

export function Skills() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".skills-sphere-wrap", {
        opacity: 0,
        scale: 0.9,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={root} className="relative py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-12 mb-20">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">02 — Stack</p>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-6xl">
          Tools I reach for.
        </h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Three years deep. Drag your cursor — the cloud follows. Hover any skill.
        </p>
      </div>

      {/* 3D floating skills sphere */}
      <div className="skills-sphere-wrap relative mx-auto h-[520px] w-full max-w-5xl md:h-[640px]">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,oklch(0.55_0.22_265/0.18),transparent_60%)]" />
        <Suspense fallback={null}>
          <SkillsSphere />
        </Suspense>
      </div>
    </section>
  );
}
