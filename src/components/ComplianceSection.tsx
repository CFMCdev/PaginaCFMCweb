"use client";

import { Reveal } from "./Reveal";

type Pillar = {
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  icon: React.ReactNode;
};

const pillars: Pillar[] = [
  {
    badge: "Ley N° 21.719",
    title: "Protección de Datos Personales",
    description:
      "Diseñamos nuestros sistemas y los de nuestros clientes con privacidad desde el diseño, confidencialidad contractual y control real del titular.",
    highlights: [
      "Consentimiento expreso (opt-in) en cookies y formularios, con revocación sencilla.",
      "Rol claro como encargado de tratamiento en proyectos B2B bajo instrucciones del cliente.",
      "Soporte para derechos ARCO-P, bloqueo temporal y transparencia en servicios cloud.",
    ],
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
      />
    ),
  },
  {
    badge: "Ley N° 17.336",
    title: "Propiedad Intelectual del Software",
    description:
      "Protegemos el valor técnico de cada entrega definiendo con transparencia la titularidad del código base y de los desarrollos a medida.",
    highlights: [
      "Resguardo de librerías, componentes reutilizables y arquitectura propia de CFMC.",
      "Licencia de uso o cesión de derechos del software a medida definida por escrito en contrato.",
      "Respeto estricto de licencias open source y derechos de autor en todos los activos digitales.",
    ],
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"
      />
    ),
  },
  {
    badge: "Ley N° 19.496",
    title: "Transparencia Comercial y Comercio Electrónico",
    description:
      "Promovemos relaciones comerciales claras en nuestras propuestas y aplicamos buenas prácticas digitales cuando construimos canales de venta online.",
    highlights: [
      "Propuestas transparentes con alcances, plazos, entregables e impuestos claramente definidos.",
      "Buenas prácticas de e-commerce para clientes: precios visibles, términos claros y derecho a retracto.",
      "Comunicaciones comerciales únicamente consentidas y con baja inmediata (Art. 28 B).",
    ],
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0 0 12 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 0 1-2.031.352 5.988 5.988 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971Zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 0 1-2.031.352 5.989 5.989 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971Z"
      />
    ),
  },
  {
    badge: "Seguridad Técnica",
    title: "Estándares de Ingeniería y Seguridad",
    description:
      "Construimos sobre arquitectura moderna de baja superficie de ataque y controles defensivos aplicados directamente en el código y la nube.",
    highlights: [
      "Cifrado HTTPS/HSTS y cabeceras HTTP endurecidas (CSP, X-Frame-Options, nosniff).",
      "Validación estricta de formularios, sanitización de URLs y protección anti-spam.",
      "Manejo aislado de secretos, rutas administrativas no indexables y auditoría de dependencias.",
    ],
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
      />
    ),
  },
];

export function ComplianceSection({
  onOpenPrivacyPolicy,
  onOpenTerms,
  onOpenCookiePreferences,
}: {
  onOpenPrivacyPolicy?: () => void;
  onOpenTerms?: () => void;
  onOpenCookiePreferences?: () => void;
}) {
  return (
    <section
      id="cumplimiento"
      className="border-b border-emerald-950/8 bg-white py-20 sm:py-28"
    >
      <div className="relative z-20 mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
              Estándares y Cumplimiento
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-slate-950 sm:text-4xl">
              Ingeniería responsable, seguridad técnica y marco normativo en
              Chile
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Cada plataforma que diseñamos integra buenas prácticas de
              seguridad desde el código junto con los pilares normativos clave
              para operar con confianza en entornos digitales y B2B.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 75} className="h-full">
              <article className="group flex h-full flex-col rounded-2xl border border-emerald-950/10 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-950/[0.06]">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-emerald-600 group-hover:to-teal-700 group-hover:text-white group-hover:ring-transparent">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.6}
                      stroke="currentColor"
                      className="h-6 w-6"
                      aria-hidden
                    >
                      {pillar.icon}
                    </svg>
                  </div>
                  <span className="rounded-full border border-emerald-200/90 bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-emerald-800">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                  {pillar.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <span className="mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="h-3 w-3"
                          aria-hidden
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-emerald-900/40 bg-[#04231c] p-6 text-white shadow-lg shadow-emerald-950/15 sm:p-7 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                Documentación y Control del Usuario
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-emerald-100/80">
                Consulta en cualquier momento nuestras políticas de privacidad,
                cláusulas de propiedad intelectual y preferencias de cookies.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {onOpenPrivacyPolicy ? (
                <button
                  type="button"
                  onClick={onOpenPrivacyPolicy}
                  className="rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-100 transition-colors hover:border-emerald-300/60 hover:bg-emerald-500/25 hover:text-white"
                >
                  Política de Privacidad
                </button>
              ) : null}
              {onOpenTerms ? (
                <button
                  type="button"
                  onClick={onOpenTerms}
                  className="rounded-xl border border-emerald-400/30 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-emerald-100 transition-colors hover:border-emerald-300/60 hover:bg-white/[0.12] hover:text-white"
                >
                  Términos y Propiedad Intelectual
                </button>
              ) : null}
              {onOpenCookiePreferences ? (
                <button
                  type="button"
                  onClick={onOpenCookiePreferences}
                  className="rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-emerald-950 transition-colors hover:bg-emerald-400"
                >
                  Configurar cookies
                </button>
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
