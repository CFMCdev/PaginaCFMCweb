"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  COOKIE_CONSENT_SERVER,
  getCookieConsentServerSnapshot,
  getCookieConsentSnapshot,
  parseCookieConsent,
  saveCookieConsent,
  subscribeCookieConsent,
} from "@/lib/cookieConsent";

function CookiePreferencesDialog({
  initialAnalytics,
  initialMarketing,
  updatedAt,
  onSave,
  onRejectAll,
  onAcceptAll,
  onClose,
  onOpenPrivacyPolicy,
}: {
  initialAnalytics: boolean;
  initialMarketing: boolean;
  updatedAt?: string;
  onSave: (selection: { analytics: boolean; marketing: boolean }) => void;
  onRejectAll: () => void;
  onAcceptAll: () => void;
  onClose: () => void;
  onOpenPrivacyPolicy: () => void;
}) {
  const [analytics, setAnalytics] = useState(initialAnalytics);
  const [marketing, setMarketing] = useState(initialMarketing);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const formattedDate = updatedAt
    ? new Date(updatedAt).toLocaleDateString("es-CL", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-preferences-title"
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
          <h2
            id="cookie-preferences-title"
            className="text-xl font-bold text-gray-900"
          >
            Preferencias de Cookies
          </h2>
          <button
            type="button"
            aria-label="Cerrar preferencias de cookies"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-5 w-5"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="space-y-5 px-6 py-6 text-sm leading-relaxed text-gray-700">
          <p>
            En cumplimiento de la <strong>Ley N° 21.719</strong> sobre
            Protección de Datos Personales en Chile, puedes aceptar, rechazar o
            configurar el uso de cookies no esenciales. Ninguna cookie de
            analítica o marketing se activará sin tu consentimiento previo y
            expreso, y puedes cambiar tu decisión en cualquier momento desde el
            pie de página.
          </p>

          {formattedDate ? (
            <p className="text-xs text-gray-500">
              Última actualización registrada: {formattedDate}.
            </p>
          ) : null}

          <div className="space-y-3">
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Cookies estrictamente necesarias
                  </h3>
                  <p className="mt-1 text-xs text-gray-600">
                    Indispensables para el funcionamiento técnico del sitio, la
                    seguridad y para recordar tu elección de consentimiento.
                  </p>
                </div>
                <span className="flex-none rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  Siempre activas
                </span>
              </div>
            </div>

            <label className="flex cursor-pointer items-start justify-between gap-4 rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:border-emerald-200">
              <div>
                <span className="block font-semibold text-gray-900">
                  Cookies de analítica y rendimiento
                </span>
                <span className="mt-1 block text-xs text-gray-600">
                  Nos ayudan a comprender de forma agregada cómo se utiliza el
                  sitio para mejorar contenidos y velocidad. Permanecen
                  desactivadas salvo que las autorices.
                </span>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-1 h-4 w-4 flex-none rounded border-gray-300 text-emerald-600 focus:ring-emerald-500/20"
              />
            </label>

            <label className="flex cursor-pointer items-start justify-between gap-4 rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:border-emerald-200">
              <div>
                <span className="block font-semibold text-gray-900">
                  Cookies de marketing y medición
                </span>
                <span className="mt-1 block text-xs text-gray-600">
                  Se emplearían únicamente si integramos campañas o medición
                  publicitaria de terceros. Desactivadas por defecto.
                </span>
              </div>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="mt-1 h-4 w-4 flex-none rounded border-gray-300 text-emerald-600 focus:ring-emerald-500/20"
              />
            </label>
          </div>

          <p className="text-xs text-gray-500">
            Para más detalles sobre el tratamiento de datos personales y tus
            derechos ARCO-P y bloqueo, consulta nuestra{" "}
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenPrivacyPolicy();
              }}
              className="font-medium text-emerald-600 underline hover:text-emerald-700"
            >
              Política de Privacidad
            </button>
            .
          </p>
        </div>

        <div className="sticky bottom-0 flex flex-wrap items-center justify-end gap-3 border-t border-gray-200 bg-white px-6 py-4">
          <button
            type="button"
            onClick={onRejectAll}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-gray-400 hover:bg-gray-50"
          >
            Rechazar no esenciales
          </button>
          <button
            type="button"
            onClick={() => onSave({ analytics, marketing })}
            className="rounded-lg border border-emerald-600 bg-white px-4 py-2.5 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-50"
          >
            Guardar preferencias
          </button>
          <button
            type="button"
            onClick={onAcceptAll}
            className="rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            Aceptar todas
          </button>
        </div>
      </div>
    </div>
  );
}

export function CookieBanner({
  preferencesOpen,
  onOpenPreferences,
  onClosePreferences,
  onOpenPrivacyPolicy,
}: {
  preferencesOpen: boolean;
  onOpenPreferences: () => void;
  onClosePreferences: () => void;
  onOpenPrivacyPolicy: () => void;
}) {
  const rawConsent = useSyncExternalStore(
    subscribeCookieConsent,
    getCookieConsentSnapshot,
    getCookieConsentServerSnapshot
  );

  if (rawConsent === COOKIE_CONSENT_SERVER) {
    return null;
  }

  const savedConsent = parseCookieConsent(rawConsent);

  const handleAcceptAll = () => {
    saveCookieConsent({ analytics: true, marketing: true });
    onClosePreferences();
  };

  const handleRejectAll = () => {
    saveCookieConsent({ analytics: false, marketing: false });
    onClosePreferences();
  };

  const handleSaveCustom = (selection: {
    analytics: boolean;
    marketing: boolean;
  }) => {
    saveCookieConsent(selection);
    onClosePreferences();
  };

  return (
    <>
      {!savedConsent && !preferencesOpen ? (
        <aside
          aria-label="Aviso de cookies"
          className="fixed inset-x-0 bottom-0 z-[90] p-4 sm:p-5"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-4 rounded-2xl border border-emerald-950/15 bg-white/95 px-6 py-5 shadow-2xl shadow-emerald-950/20 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-3xl items-start gap-3.5 text-sm leading-relaxed text-slate-600">
              <span className="mt-0.5 hidden h-9 w-9 flex-none items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80 sm:flex">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.6}
                  stroke="currentColor"
                  className="h-5 w-5"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                  />
                </svg>
              </span>
              <div>
                <p className="font-bold text-slate-900">
                  Tu privacidad y uso de cookies (Ley N° 21.719)
                </p>
                <p className="mt-1 text-slate-600">
                  Utilizamos cookies técnicas necesarias para el funcionamiento
                  del sitio. Las cookies opcionales de analítica o marketing
                  solo se activarán si las aceptas expresamente. Puedes
                  rechazarlas o configurarlas en cualquier momento.{" "}
                  <button
                    type="button"
                    onClick={onOpenPrivacyPolicy}
                    className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-800"
                  >
                    Ver Política de Privacidad
                  </button>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 lg:flex-none">
              <button
                type="button"
                onClick={handleRejectAll}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                Rechazar no esenciales
              </button>
              <button
                type="button"
                onClick={onOpenPreferences}
                className="rounded-xl border border-emerald-600 bg-white px-4 py-2.5 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-50"
              >
                Configurar
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-700/20 transition-all hover:from-emerald-700 hover:to-teal-800"
              >
                Aceptar todas
              </button>
            </div>
          </div>
        </aside>
      ) : null}

      {preferencesOpen ? (
        <CookiePreferencesDialog
          initialAnalytics={savedConsent?.analytics ?? false}
          initialMarketing={savedConsent?.marketing ?? false}
          updatedAt={savedConsent?.updatedAt}
          onSave={handleSaveCustom}
          onRejectAll={handleRejectAll}
          onAcceptAll={handleAcceptAll}
          onClose={onClosePreferences}
          onOpenPrivacyPolicy={onOpenPrivacyPolicy}
        />
      ) : null}
    </>
  );
}
