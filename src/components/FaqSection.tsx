"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";

const faqs = [
  {
    question: "¿Cuánto demora desarrollar una página web o software a medida?",
    answer:
      "Una landing corporativa o sitio autoadministrable suele entregarse entre 2 y 4 semanas. Para plataformas web o aplicaciones a medida, definimos hitos semanales en la etapa de diagnóstico para que veas avances reales desde las primeras semanas.",
  },
  {
    question: "¿Podré actualizar los textos e imágenes sin saber programar?",
    answer:
      "Sí. Integramos paneles de edición visual modernos (como TinaCMS) para que puedas cambiar textos, servicios, fotos o datos de contacto en minutos y con respaldo automático de cada versión.",
  },
  {
    question: "¿Trabajan solo en Talca o con empresas de todo Chile?",
    answer:
      "Nuestra oficina está en Talca (Región del Maule), pero trabajamos de forma remota y presencial con pymes, emprendimientos y organizaciones en todo Chile, con reuniones periódicas y comunicación directa.",
  },
  {
    question:
      "¿Cómo cuidan la seguridad técnica y el cumplimiento normativo en Chile?",
    answer:
      "Trabajamos con estándares integrales: infraestructura cloud con HTTPS/HSTS y cabeceras HTTP de seguridad (CSP, X-Frame-Options, nosniff), sanitización de formularios, protección de datos y cookies opt-in según la Ley N° 21.719, resguardo de propiedad intelectual (Ley N° 17.336) y buenas prácticas de transparencia comercial y comercio electrónico (Ley N° 19.496).",
  },
  {
    question:
      "¿Cómo regulan la propiedad intelectual cuando desarrollan software a medida?",
    answer:
      "En cada propuesta y contrato definimos con claridad la propiedad intelectual bajo la Ley N° 17.336: CFMC WebCompany SpA conserva los derechos sobre sus librerías, componentes reutilizables y arquitectura base, mientras que sobre el desarrollo específico construido para tu empresa acordamos expresamente la licencia de uso o cesión de derechos patrimoniales que corresponda.",
  },
  {
    question: "¿Ofrecen soporte y mantención después de publicar el proyecto?",
    answer:
      "Sí. Contamos con planes de soporte continuo, monitoreo, actualizaciones de seguridad y evolución de funcionalidades para que tu plataforma siga creciendo junto a tu empresa.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-b border-emerald-950/8 bg-[#f6faf8] py-20 sm:py-28"
    >
      <div className="relative z-20 mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-flex items-center rounded-full border border-emerald-200/80 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800 shadow-2xs">
                Preguntas Frecuentes
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-slate-950 sm:text-4xl">
                Respuestas claras antes de partir
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Resolvemos las dudas más habituales sobre plazos, administración
                de contenidos, seguridad y soporte continuo.
              </p>

              <div className="mt-8 rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-6">
                <p className="text-sm font-bold text-emerald-950">
                  ¿Tienes un requerimiento específico?
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-emerald-900/75">
                  Cuéntanos tu idea y te orientamos sin compromiso sobre la
                  mejor arquitectura y presupuesto.
                </p>
                <a
                  href="#contacto"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-900"
                >
                  Ir al formulario de contacto
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-4 w-4"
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
          </div>

          <div className="space-y-3.5 lg:col-span-7">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={item.question} delay={idx * 60}>
                  <div
                    className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? "border-emerald-300 bg-emerald-50/40 shadow-md shadow-emerald-950/[0.04]"
                        : "border-slate-200/90 bg-white hover:border-emerald-200"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="text-base font-semibold text-slate-900">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-8 w-8 flex-none items-center justify-center rounded-lg border transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-emerald-600 bg-emerald-600 text-white"
                            : "border-slate-200 bg-slate-50 text-emerald-700"
                        }`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="h-4 w-4"
                          aria-hidden
                        >
                          <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
                        </svg>
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
