"use client";

import { TinaField } from "./TinaField";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { sanitizeEmailHref, sanitizePhoneHref } from "@/lib/security";
import { CFMC_CHANNELS } from "@/lib/oficina";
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

              <div className="mt-8 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300/80">
                  Canales directos 24/7 (Agenda Google Meet)
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={CFMC_CHANNELS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="WhatsApp Business (+56 9 4920 7976)"
                    aria-label="Escribir por WhatsApp Business"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/20 text-emerald-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-[#25D366] hover:text-white hover:shadow-lg hover:shadow-emerald-500/30"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5"
                      aria-hidden
                    >
                      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .15 5.34.15 11.91c0 2.1.55 4.15 1.59 5.95L0 24l6.31-1.65a11.88 11.88 0 0 0 5.75 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.46-8.43Zm-8.46 18.33h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.27c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.9-9.91 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
                    </svg>
                  </a>

                  <a
                    href={CFMC_CHANNELS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Instagram (@cfmcwebcompany)"
                    aria-label="Escribir por Instagram"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/25 bg-white/[0.06] text-emerald-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-pink-400 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 hover:text-white hover:shadow-lg hover:shadow-pink-500/25"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5"
                      aria-hidden
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
                    </svg>
                  </a>

                  <a
                    href={CFMC_CHANNELS.messengerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Facebook Messenger (Cfmcwebcompany)"
                    aria-label="Escribir por Facebook Messenger"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/25 bg-white/[0.06] text-emerald-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400 hover:bg-gradient-to-tr hover:from-blue-600 hover:to-fuchsia-500 hover:text-white hover:shadow-lg hover:shadow-blue-500/25"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5"
                      aria-hidden
                    >
                      <path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.744 6.614 4.469 8.654V24l4.088-2.242c1.092.3 2.246.464 3.443.464 6.627 0 12-4.974 12-11.111C24 4.974 18.627 0 12 0Zm1.191 14.963-3.055-3.26-5.963 3.26L10.732 8l3.131 3.259L19.752 8l-6.561 6.963Z" />
                    </svg>
                  </a>

                  <a
                    href={`mailto:${cleanEmail || CFMC_CHANNELS.email}?subject=${encodeURIComponent("Agendar reunión Google Meet — CFMC WebCompany")}`}
                    title={`Escribir correo a ${cleanEmail || CFMC_CHANNELS.email}`}
                    aria-label={`Enviar correo a ${cleanEmail || CFMC_CHANNELS.email}`}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/25 bg-white/[0.06] text-emerald-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-red-400 hover:bg-red-500 hover:text-white hover:shadow-lg hover:shadow-red-500/25"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5"
                      aria-hidden
                    >
                      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-emerald-400/20 bg-white/[0.05] px-4 py-3.5 text-xs leading-relaxed text-emerald-100/85">
                <span className="font-semibold text-emerald-300">
                  Atención centralizada:
                </span>{" "}
                todos nuestros canales están conectados a nuestra Oficina IA para
                coordinar tu reunión por Google Meet de inmediato.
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
