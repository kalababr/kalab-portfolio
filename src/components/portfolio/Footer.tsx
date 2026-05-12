export function Footer() {
  const top = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-muted-foreground md:flex-row md:px-12">
        <div>© {new Date().getFullYear()} Kalab Abraham. Built with care.</div>
        <button
          onClick={top}
          className="rounded-full hairline px-4 py-2 hover:border-accent hover:text-accent transition-colors"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
