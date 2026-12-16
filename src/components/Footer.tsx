"use client";

import { TinaField } from "./TinaField";
import type { SettingsQuery } from "@/tina/__generated__/types";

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
  const socialLinks = (settings.social ?? []).flatMap((item) => {
    const label = item?.label?.trim();
    const url = item?.url?.trim();
    return label && url ? [{ label, url }] : [];
  });

  return (
    <footer className="border-t border-gray-100 bg-gray-50 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <TinaField data={settings} field="footerText">
          <p className="text-center text-sm text-gray-500 md:text-left">
            {settings.footerText ??
              `© ${new Date().getFullYear()} ${settings.siteName}`}
          </p>
        </TinaField>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {onOpenPrivacyPolicy ? (
            <button
              type="button"
              onClick={onOpenPrivacyPolicy}
              className="text-sm text-gray-500 transition-colors hover:text-emerald-600"
            >
              Política de Privacidad
            </button>
          ) : null}
          {onOpenTerms ? (
            <button
              type="button"
              onClick={onOpenTerms}
              className="text-sm text-gray-500 transition-colors hover:text-emerald-600"
            >
              Términos y Aviso Legal
            </button>
          ) : null}
          {onOpenCookiePreferences ? (
            <button
              type="button"
              onClick={onOpenCookiePreferences}
              className="text-sm text-gray-500 transition-colors hover:text-emerald-600"
            >
              Configurar cookies
            </button>
          ) : null}

          {socialLinks.length > 0 ? (
            <ul className="flex items-center gap-5 border-gray-200 sm:border-l sm:pl-6">
              {socialLinks.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-500 transition-colors hover:text-emerald-600"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
