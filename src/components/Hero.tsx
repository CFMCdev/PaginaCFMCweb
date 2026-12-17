"use client";

import { tinaField } from "tinacms/dist/react";
import { TinaField } from "./TinaField";
import { sanitizeHref, sanitizeImageSrc } from "@/lib/security";
import type { HomeQuery } from "@/tina/__generated__/types";

const engineeringPillars = [
  {
    title: "Software & Web a Medida",
    detail:
      "Arquitectura escalable, código mantenible y propiedad intelectual clara (Ley N° 17.336).",
  },
  {
    title: "Infraestructura Cloud & Seguridad",
    detail:
      "Despliegue en la nube, HTTPS/HSTS, cabeceras CSP y validación defensiva en cada entrega.",
  },
  {
    title: "Cumplimiento Integral en Chile",
    detail:
      "Protección de datos (Ley N° 21.719) y transparencia comercial digital (Ley N° 19.496).",
  },
];

const techTags = ["Next.js", "TypeScript", "Python", "Cloud", "Móvil"];

function EngineeringShowcase() {
  return (
    <div className="animate-float-slow relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-emerald-500/25 via-teal-400/15 to-transparent blur-2xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-emerald-700/45 bg-[#04231c] p-6 text-white shadow-2xl shadow-emerald-950/30 sm:p-7">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-emerald-400/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-emerald-500/15"
        >
          <div className="animate-pulse-line h-full w-1/3 bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />
        </div>

        <div className="flex items-center justify-between border-b border-emerald-400/15 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-teal-400/55" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-200/30" />
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wide text-emerald-300/90">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            cfmc.engineering
          </span>
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
            Estándar de Ingeniería
          </p>
          <p className="mt-1.5 text-lg font-semibold tracking-tight text-white">
            Productos digitales pensados para crecer con tu negocio
          </p>
        </div>

        <div className="mt-5 space-y-3">
          {engineeringPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group flex items-start gap-3 rounded-xl border border-emerald-400/15 bg-white/[0.04] p-3.5 transition-all duration-200 hover:translate-x-1 hover:border-emerald-400/40 hover:bg-white/[0.08]"
            >
              <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300 transition-colors group-hover:bg-emerald-500 group-hover:text-emerald-950">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden
                >
                  <path
                    fillRule="evenodd"
                    d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
              <div>
                <p className="text-sm font-semibold text-white">
                  {pillar.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-emerald-100/75">
                  {pillar.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-emerald-400/15 pt-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {techTags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-200 transition-colors hover:border-emerald-300/50 hover:bg-emerald-400/20"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="font-mono text-[11px] text-emerald-300/80">
            99.9% SLA
          </span>
        </div>
      </div>
    </div>
  );
}

export function Hero({ home }: { home: HomeQuery["home"] }) {
  const title = home.title ?? "";
  const highlight = home.highlight?.trim();
  const heroImage = sanitizeImageSrc(home.heroImage);

  let titleNode: React.ReactNode = title;
  if (highlight) {
    const idx = title.indexOf(highlight);
    if (idx !== -1) {
      const before = title.slice(0, idx);
      const after = title.slice(idx + highlight.length);
      titleNode = (
        <>
          {before}
          <span className="bg-gradient-to-r from-emerald-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
            {highlight}
          </span>
          {after}
        </>
      );
    }
  }

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-50/55 via-white to-white pt-28 pb-20 sm:pt-36 sm:pb-24"
    >
      <div
        aria-hidden
        className="bg-grid-emerald pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_35%,transparent_95%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-28 left-1/2 h-[28rem] w-[46rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-300/25 via-teal-200/20 to-emerald-200/15 blur-3xl"
      />

      <div className="relative z-20 mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            {home.badge ? (
              <div className="animate-hero-enter">
                <TinaField data={home} field="badge">
                  <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-200/90 bg-white/95 px-4 py-1.5 text-sm font-medium text-emerald-800 shadow-xs">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                    </span>
                    {home.badge}
                  </span>
                </TinaField>
              </div>
            ) : null}

            <div className="animate-hero-enter animate-hero-delay-1">
              <TinaField data={home} field="title" className="mt-6">
                <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-[3.45rem]">
                  {titleNode}
                </h1>
              </TinaField>
            </div>

            {home.description ? (
              <div className="animate-hero-enter animate-hero-delay-2">
                <TinaField data={home} field="description" className="mt-6">
                  <p className="max-w-2xl text-lg leading-relaxed text-slate-600">
                    {home.description}
                  </p>
                </TinaField>
              </div>
            ) : null}

            <div className="animate-hero-enter animate-hero-delay-3 mt-9 flex flex-wrap items-center gap-4">
              {home.ctaPrimary?.label ? (
                <TinaField data={home} field="ctaPrimary">
                  <a
                    href={sanitizeHref(home.ctaPrimary.href, "#contacto")}
                    className="btn-shine group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-700/25 transition-all duration-200 hover:-translate-y-0.5 hover:from-emerald-700 hover:to-teal-800 hover:shadow-xl hover:shadow-emerald-700/35"
                  >
                    {home.ctaPrimary.label}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden
                    >
                      <path
                        fillRule="evenodd"
                        d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                </TinaField>
              ) : null}
              {home.ctaSecondary?.label ? (
                <TinaField data={home} field="ctaSecondary">
                  <a
                    href={sanitizeHref(home.ctaSecondary.href, "#servicios")}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300/90 bg-white px-7 py-3.5 text-base font-semibold text-slate-700 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500 hover:bg-emerald-50/50 hover:text-emerald-800 hover:shadow-sm"
                  >
                    {home.ctaSecondary.label}
                  </a>
                </TinaField>
              ) : null}
            </div>
          </div>

          <div className="animate-hero-enter animate-hero-delay-2 lg:col-span-5">
            {heroImage ? (
              <TinaField data={home} field="heroImage">
                <div className="animate-float-slow relative">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-emerald-500/20 via-teal-400/15 to-transparent blur-2xl"
                  />
                  <div className="relative overflow-hidden rounded-2xl border border-emerald-950/10 bg-white p-2 shadow-2xl shadow-emerald-950/15">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={heroImage}
                      alt={title || "CFMC WebCompany SpA"}
                      className="h-auto w-full rounded-xl object-cover"
                    />
                  </div>
                </div>
              </TinaField>
            ) : (
              <EngineeringShowcase />
            )}
          </div>
        </div>

        {home.stats && home.stats.length > 0 ? (
          <dl className="animate-hero-enter animate-hero-delay-4 mt-16 grid grid-cols-1 gap-5 sm:grid-cols-3 lg:mt-20">
            {home.stats.map((stat, i) =>
              stat ? (
                <div
                  key={i}
                  data-tina-field={tinaField(home, "stats")}
                  className="group relative overflow-hidden rounded-2xl border border-emerald-950/10 bg-white p-6 shadow-sm shadow-emerald-950/[0.04] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-900/[0.08]"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-600 to-teal-500 opacity-85 transition-opacity group-hover:opacity-100"
                  />
                  <dd className="text-3xl font-bold tracking-tight text-emerald-700 tabular-nums transition-transform duration-300 group-hover:translate-x-0.5 sm:text-4xl">
                    {stat.value}
                  </dd>
                  <dt className="mt-1.5 text-sm font-medium text-slate-600">
                    {stat.label}
                  </dt>
                </div>
              ) : null
            )}
          </dl>
        ) : null}
      </div>
    </section>
  );
}
