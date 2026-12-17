"use client";

import { Reveal } from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Diagnóstico y Alcance",
    description:
      "Entendemos tus objetivos de negocio, procesos actuales y prioridades para definir una hoja de ruta clara y transparente.",
  },
  {
    number: "02",
    title: "Diseño UX/UI y Arquitectura",
    description:
      "Prototipamos la experiencia de usuario y definimos una arquitectura moderna, segura y pensada para escalar.",
  },
  {
    number: "03",
    title: "Desarrollo Ágil",
    description:
      "Construimos en entregas iterativas y demostrables para que valides avances reales desde las primeras semanas.",
  },
  {
    number: "04",
    title: "Lanzamiento y Acompañamiento",
    description:
      "Publicamos en infraestructura cloud optimizada, capacitamos a tu equipo y te acompañamos con soporte continuo.",
  },
];

export function ProcessSection() {
  return (
    <section
      id="proceso"
      className="relative overflow-hidden bg-[#04231c] py-20 text-white sm:py-28"
    >
      <div
        aria-hidden
        className="bg-grid-dark-emerald pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-emerald-400/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl"
      />

      <div className="relative z-20 mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                Metodología de Trabajo
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                De tu idea a una solución en producción, sin sorpresas
              </h2>
              <p className="mt-4 text-base leading-relaxed text-emerald-100/75 sm:text-lg">
                Un proceso claro, colaborativo y medible que mantiene cada
                entrega alineada con tus metas comerciales.
              </p>
            </div>

            <a
              href="#contacto"
              className="btn-shine group inline-flex w-fit items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300/60 hover:bg-emerald-500/25 hover:text-white"
            >
              Solicitar diagnóstico inicial
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          </div>
        </Reveal>

        <div className="relative mt-14">
          <div
            aria-hidden
            className="pointer-events-none absolute top-9 left-8 right-8 hidden h-px bg-gradient-to-r from-emerald-400/15 via-emerald-400/45 to-teal-400/15 lg:block"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 90} className="h-full">
                <div className="group relative flex h-full flex-col rounded-2xl border border-emerald-400/15 bg-[#062b22]/90 p-6 backdrop-blur-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/45 hover:bg-[#08352a] hover:shadow-xl hover:shadow-black/25">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 font-mono text-sm font-bold text-emerald-300 transition-all duration-300 group-hover:scale-105 group-hover:border-emerald-300 group-hover:bg-emerald-500 group-hover:text-emerald-950">
                      {step.number}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-emerald-300/50 transition-colors group-hover:text-emerald-300/90">
                      Fase {index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-emerald-100/75">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
