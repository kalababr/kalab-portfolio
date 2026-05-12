import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useMagnetic } from "@/lib/animations/useMagnetic";

const SOCIALS = [
  { label: "Twitter", href: "#" },
  { label: "GitHub", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Email", href: "mailto:hello@kalababraham.dev" },
];

function SocialIcon({ label, href }: { label: string; href: string }) {
  const ref = useMagnetic<HTMLAnchorElement>(0.4, 80);
  return (
    <a
      ref={ref}
      href={href}
      className="rounded-full hairline px-5 py-2.5 text-sm hover:border-accent hover:text-accent transition-colors"
    >
      {label}
    </a>
  );
}

export function Contact() {
  const [data, setData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const ctaRef = useMagnetic<HTMLButtonElement>(0.35, 100);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!data.name.trim()) errs.name = "Required";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) errs.email = "Invalid email";
    if (data.message.trim().length < 10) errs.message = "A bit more, please";
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSubmitted(true);
  }

  return (
    <section id="contact" className="relative mx-auto max-w-4xl px-6 py-32 text-center md:px-12">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">05 — Contact</p>
      <h2 className="mx-auto mt-4 max-w-3xl font-display font-semibold tracking-tight"
        style={{ fontSize: "clamp(2.75rem, 8vw, 6rem)", lineHeight: 0.95 }}>
        Let's build <span className="italic text-accent">something.</span>
      </h2>
      <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
        Have a product idea or a hard problem? I reply within 24 hours.
      </p>

      <div className="relative mx-auto mt-14 max-w-xl text-left">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              onSubmit={submit}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="field">
                <input
                  id="name" placeholder=" "
                  value={data.name}
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  aria-invalid={!!errors.name}
                />
                <label htmlFor="name">Name</label>
                {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
              </div>
              <div className="field">
                <input
                  id="email" type="email" placeholder=" "
                  value={data.email}
                  onChange={(e) => setData({ ...data, email: e.target.value })}
                />
                <label htmlFor="email">Email</label>
                {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
              </div>
              <div className="field">
                <textarea
                  id="message" placeholder=" "
                  value={data.message}
                  onChange={(e) => setData({ ...data, message: e.target.value })}
                />
                <label htmlFor="message">Message</label>
                {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
              </div>
              <button
                ref={ctaRef}
                type="submit"
                className="w-full rounded-full bg-foreground py-4 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                Send message →
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="ok"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center rounded-2xl hairline bg-card p-12 text-center"
            >
              <svg width="72" height="72" viewBox="0 0 72 72" className="text-accent">
                <circle cx="36" cy="36" r="32" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.3" />
                <motion.path
                  d="M22 38 L33 49 L52 26"
                  fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />
              </svg>
              <h3 className="mt-6 text-2xl font-semibold">Message sent.</h3>
              <p className="mt-2 text-muted-foreground">I'll get back to you shortly.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
        {SOCIALS.map((s) => <SocialIcon key={s.label} {...s} />)}
      </div>
    </section>
  );
}
