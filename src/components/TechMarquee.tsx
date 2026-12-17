"use client";

const marqueeItems = [
  "Next.js & React",
  "TypeScript Estricto",
  "Python & Backend",
  "Node.js & APIs",
  "Flutter & Apps Móviles",
  "Tailwind CSS",
  "Cloudflare Workers",
  "Docker & DevOps",
  "PostgreSQL & Firebase",
  "TinaCMS Autoadministrable",
  "Seguridad HTTP & CSP",
  "Leyes 21.719 · 17.336 · 19.496",
];

function MarqueeGroup() {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {marqueeItems.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-3 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.14em] text-slate-600 transition-colors hover:text-emerald-700 sm:text-[13px]"
        >
          <span
            aria-hidden
            className="h-1.5 w-1.5 rounded-full bg-emerald-500"
          />
          {item}
        </span>
      ))}
    </div>
  );
}

export function TechMarquee() {
  return (
    <section
      aria-label="Tecnologías y capacidades"
      className="border-y border-emerald-950/8 bg-white/95 py-4"
    >
      <div className="relative z-20 mx-auto max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee">
          <MarqueeGroup />
          <div aria-hidden="true">
            <MarqueeGroup />
          </div>
        </div>
      </div>
    </section>
  );
}
