"use client";

import { TinaField } from "./TinaField";
import { sanitizeHref, sanitizeImageSrc } from "@/lib/security";
import type { SettingsQuery } from "@/tina/__generated__/types";

const quickLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Nosotros", href: "#sobre-nosotros" },
  { label: "Estándares y seguridad", href: "#cumplimiento" },
  { label: "Preguntas frecuentes", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export function Footer({
  settings,
  onOpenPrivacyPolicy,
  onOpenTerms,
  onOpenCookiePreferences,
}: {
  settings: SettingsQuery["settings"];
  onOpenPrivacyPolicy?: () => void;
  onOpenTerms?: () => void;
  onOpenCookiePreferences?: () => void;
}) {
  const logoSrc = sanitizeImageSrc(settings.logo) ?? "/uploads/cfmc-logo.jpg";
  const socialLinks = (settings.social ?? []).flatMap((item) => {
    const label = item?.label?.trim();
    const safeUrl = sanitizeHref(item?.url, "");
    const isExternalHttp =
      safeUrl.startsWith("https://") || safeUrl.startsWith("http://");
    return label && isExternalHttp ? [{ label, url: safeUrl }] : [];
  });

  return (
    <footer className="border-t border-emerald-400/15 bg-[#031914] text-emerald-100/80">
      <div className="relative z-20 mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#inicio" className="group inline-flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logoSrc}
                alt={`Logo ${settings.siteName.trim()}`}
                className="h-10 w-10 rounded-full object-cover shadow-md ring-2 ring-emerald-400/35 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="text-base font-bold tracking-tight text-white">
                {settings.siteName.trim()}
              </span>
            </a>

            {settings.tagline ? (
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-emerald-100/65">
                {settings.tagline}
              </p>
            ) : null}

            <p className="mt-3 max-w-sm text-xs leading-relaxed text-emerald-100/50">
              Diseño, código fuente, componentes y contenidos propios protegidos
              por derechos de autor conforme a la Ley N° 17.336.
            </p>

            {socialLinks.length > 0 ? (
              <ul className="mt-5 flex flex-wrap items-center gap-3">
                {socialLinks.map((item, i) => (
                  <li key={i}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-lg border border-emerald-400/20 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-emerald-200 transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
              Navegación
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-emerald-100/70 transition-colors hover:text-emerald-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
              Cumplimiento y Legal
            </h3>
            <ul className="mt-4 space-y-2.5">
              {onOpenPrivacyPolicy ? (
                <li>
                  <button
                    type="button"
                    onClick={onOpenPrivacyPolicy}
                    className="text-left text-sm text-emerald-100/70 transition-colors hover:text-emerald-300"
                  >
                    Política de Privacidad (Ley N° 21.719)
                  </button>
                </li>
              ) : null}
              {onOpenTerms ? (
                <li>
                  <button
                    type="button"
                    onClick={onOpenTerms}
                    className="text-left text-sm text-emerald-100/70 transition-colors hover:text-emerald-300"
                  >
                    Términos, Propiedad Intelectual y Consumo (Leyes N° 17.336 y
                    19.496)
                  </button>
                </li>
              ) : null}
              {onOpenCookiePreferences ? (
                <li>
                  <button
                    type="button"
                    onClick={onOpenCookiePreferences}
                    className="text-left text-sm text-emerald-100/70 transition-colors hover:text-emerald-300"
                  >
                    Configurar preferencias de cookies
                  </button>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-emerald-400/15 pt-7 text-xs text-emerald-100/55 sm:flex-row">
          <TinaField data={settings} field="footerText">
            <p className="text-center sm:text-left">
              {settings.footerText ??
                `© ${new Date().getFullYear()} ${settings.siteName}`}
            </p>
          </TinaField>
          <p>Talca, Región del Maule · Chile</p>
        </div>
      </div>
    </footer>
  );
}
