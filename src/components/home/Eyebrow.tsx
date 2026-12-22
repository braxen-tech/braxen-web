export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`mb-6 text-xs font-medium uppercase tracking-[0.28em] ${
        light ? "text-white/70" : "text-[var(--muted-foreground)]"
      }`}
    >
      <span className="mr-3 inline-block h-px w-8 translate-y-[-3px] bg-[var(--accent-gold)]" aria-hidden />
      {children}
    </p>
  );
}
