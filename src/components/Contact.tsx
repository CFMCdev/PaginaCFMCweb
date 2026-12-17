"use client";

import { TinaField } from "./TinaField";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { sanitizeEmailHref, sanitizePhoneHref } from "@/lib/security";
import type { ContactQuery } from "@/tina/__generated__/types";

const infoIcons: Record<string, React.ReactNode> = {
  address: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
    />
  ),
  phone: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
    />
  ),
  email: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
    />
  ),
  schedule: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
    />
  ),
};

function InfoItem({
  icon,
  label,
  value,
  href,
}: {
  icon: string;
  label: string;
  value: string | null;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-500/15 text-emerald-300">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.6}
          stroke="currentColor"
          className="h-5 w-5"
          aria-hidden
        >
          {infoIcons[icon]}
        </svg>
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300/80">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            className="mt-1 inline-block break-all text-sm font-medium text-white transition-colors hover:text-emerald-300"
          >
            {value}
          </a>
        ) : (
          <p className="mt-1 text-sm leading-relaxed text-emerald-50/90">
            {value}
          </p>
        )}
      </div>
    </div>
  );
}

export function ContactSection({
  contact,
  hasOpenedPolicy,
  onOpenPrivacyPolicy,
}: {
  contact: ContactQuery["contact"];
  hasOpenedPolicy?: boolean;
  onOpenPrivacyPolicy?: () => void;
}) {
  const phoneHref = sanitizePhoneHref(contact.phone);
  const cleanEmail = contact.email?.trim();
  const emailHref = sanitizeEmailHref(cleanEmail);

  return (
    <section id="contacto" className="bg-white py-20 sm:py-28">
      <div className="relative z-20 mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
              Contacto
            </span>
            <TinaField data={contact} field="heading" className="mt-4">
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-slate-950 sm:text-4xl">
                {contact.heading}
              </h2>
            </TinaField>
            {contact.intro ? (
              <TinaField data={contact} field="intro" className="mt-4">
                <p className="text-lg leading-relaxed text-slate-600">
                  {contact.intro}
                </p>
              </TinaField>
            ) : null}
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <Reveal className="lg:col-span-5" delay={60}>
            <div className="relative h-full overflow-hidden rounded-2xl border border-emerald-900/40 bg-[#04231c] p-7 text-white shadow-xl shadow-emerald-950/15 sm:p-9">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-emerald-400/15 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-20 -left-12 h-52 w-52 rounded-full bg-teal-400/10 blur-3xl"
            />

            <div className="relative flex h-full flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-white">
                  Información directa
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-emerald-100/75">
                  Escríbenos o llámanos para agendar una reunión de diagnóstico
                  sin compromiso.
                </p>

                <div className="mt-8 space-y-6">
                  {contact.address ? (
                    <TinaField data={contact} field="address">
                      <InfoItem
                        icon="address"
                        label="Dirección"
                        value={`${contact.address}${contact.city ? ` — ${contact.city}` : ""}`}
                      />
                    </TinaField>
                  ) : null}
                  {contact.phone ? (
                    <TinaField data={contact} field="phone">
                      <InfoItem
                        icon="phone"
                        label="Teléfono"
                        value={contact.phone}
                        href={phoneHref}
                      />
                    </TinaField>
                  ) : null}
                  {cleanEmail ? (
                    <TinaField data={contact} field="email">
                      <InfoItem
                        icon="email"
                        label="Correo"
                        value={cleanEmail}
                        href={emailHref}
                      />
                    </TinaField>
                  ) : null}
                  {contact.schedule ? (
                    <TinaField data={contact} field="schedule">
                      <InfoItem
                        icon="schedule"
                        label="Horario"
                        value={contact.schedule}
                      />
                    </TinaField>
                  ) : null}
                </div>
              </div>

              <div className="mt-10 rounded-xl border border-emerald-400/20 bg-white/[0.05] px-4 py-3.5 text-xs leading-relaxed text-emerald-100/85">
                <span className="font-semibold text-emerald-300">
                  Compromiso de respuesta:
                </span>{" "}
                contestamos todas las consultas dentro de las próximas 24 horas
                hábiles.
              </div>
            </div>
          </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={140}>
            <div className="h-full rounded-2xl border border-emerald-950/10 bg-white p-7 shadow-xl shadow-emerald-950/[0.05] sm:p-9">
              <div className="mb-6 border-b border-slate-100 pb-5">
                <h3 className="text-xl font-bold tracking-tight text-slate-900">
                  Envíanos un mensaje
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Cuéntanos brevemente qué necesitas construir o mejorar.
                </p>
              </div>
              <ContactForm
                successMessage={contact.formSuccessMessage ?? undefined}
                contactEmail={cleanEmail}
                hasOpenedPolicy={hasOpenedPolicy}
                onOpenPrivacyPolicy={onOpenPrivacyPolicy}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
