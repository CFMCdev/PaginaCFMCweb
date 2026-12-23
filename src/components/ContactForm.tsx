"use client";

import { useRef, useState } from "react";
import { PrivacyPolicyModal } from "./PrivacyPolicyModal";
import {
  COOKIE_CONSENT_VERSION,
  getCookieConsent,
} from "@/lib/cookieConsent";
import {
  isValidEmail,
  normalizeMultiline,
  stripControlChars,
} from "@/lib/security";
import { OficinaApiError, submitWebContact } from "@/lib/oficina";

const DEFAULT_CONTACT_EMAIL = "contactocfmcweb@gmail.com";
const DAILY_CONTACT_LIMIT = 2;
const DAILY_CONTACT_KEY = "cfmc_contact_daily_v1";

function getChileDateKey(): string {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Santiago",
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function getTodayContactCount(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.localStorage.getItem(DAILY_CONTACT_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as { date?: string; count?: number };
    return parsed.date === getChileDateKey() ? Number(parsed.count || 0) : 0;
  } catch {
    return 0;
  }
}

function incrementTodayContactCount(): void {
  if (typeof window === "undefined") return;
  try {
    const date = getChileDateKey();
    const next = getTodayContactCount() + 1;
    window.localStorage.setItem(
      DAILY_CONTACT_KEY,
      JSON.stringify({ date, count: next })
    );
  } catch {}
}

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 160;
const MAX_MESSAGE_LENGTH = 2000;
const MIN_MESSAGE_LENGTH = 10;
const SUBMIT_COOLDOWN_MS = 30_000;

type Status = "idle" | "sending" | "success" | "error";

type ConsentAudit = {
  acceptedPolicy: boolean;
  openedPolicy: boolean;
  acceptMarketing: boolean;
  timestampChile: string;
  timestampIso: string;
  policyVersion: string;
  cookiesSummary: string;
};

function getCookiesSummary(): string {
  const consent = getCookieConsent();
  if (!consent) return "Sin selección registrada (solo técnicas activas)";
  return `Técnicas: Sí | Analítica: ${consent.analytics ? "Sí" : "No"} | Marketing: ${consent.marketing ? "Sí" : "No"}`;
}

function formatChileTimestamp(date: Date): string {
  try {
    return date.toLocaleString("es-CL", {
      timeZone: "America/Santiago",
      dateStyle: "short",
      timeStyle: "medium",
    });
  } catch {
    return date.toISOString();
  }
}

function buildMailtoUrl(
  targetEmail: string,
  name: string,
  email: string,
  message: string,
  audit: ConsentAudit
) {
  const safeName = stripControlChars(name).slice(0, MAX_NAME_LENGTH);
  const safeEmail = stripControlChars(email).slice(0, MAX_EMAIL_LENGTH);
  const safeMessage = normalizeMultiline(message).slice(0, MAX_MESSAGE_LENGTH);

  const bodyLines = [
    safeMessage,
    "",
    "--- Datos del remitente ---",
    `Nombre: ${safeName}`,
    `Correo: ${safeEmail}`,
    "",
    "--- Registro de consentimiento (Ley N° 21.719) ---",
    `Aceptó Política de Privacidad: ${audit.acceptedPolicy ? "Sí" : "No"}`,
    `Abrió la Política de Privacidad: ${audit.openedPolicy ? "Sí (abrió el documento)" : "No"}`,
    `Aceptó comunicaciones comerciales: ${audit.acceptMarketing ? "Sí" : "No"}`,
    `Preferencias de cookies: ${audit.cookiesSummary}`,
    `Fecha y hora (Chile): ${audit.timestampChile}`,
    `Versión política: ${audit.policyVersion}`,
  ];

  const params = new URLSearchParams({
    subject: `Nueva consulta web CFMC — ${safeName}`,
    body: bodyLines.join("\n"),
  });
  return `mailto:${targetEmail}?${params.toString()}`;
}

export function ContactForm({
  successMessage,
  contactEmail,
  hasOpenedPolicy = false,
  onOpenPrivacyPolicy,
}: {
  successMessage?: string;
  contactEmail?: string | null;
  hasOpenedPolicy?: boolean;
  onOpenPrivacyPolicy?: () => void;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [acceptedPolicy, setAcceptedPolicy] = useState(false);
  const [acceptMarketing, setAcceptMarketing] = useState(false);
  const [localOpenedPolicy, setLocalOpenedPolicy] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false);
  const [error, setError] = useState("");
  const lastSubmitAtRef = useRef<number>(0);

  const resolvedEmail =
    contactEmail && isValidEmail(contactEmail)
      ? contactEmail.trim()
      : DEFAULT_CONTACT_EMAIL;

  const openedPolicy = hasOpenedPolicy || localOpenedPolicy;

  function handleReset() {
    setName("");
    setEmail("");
    setMessage("");
    setWebsite("");
    setAcceptedPolicy(false);
    setAcceptMarketing(false);
    setError("");
    setStatus("idle");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Campo honeypot anti-spam: si un bot lo completa, evitamos enviar la solicitud.
    if (website.trim() !== "") {
      setStatus("success");
      return;
    }

    if (getTodayContactCount() >= DAILY_CONTACT_LIMIT) {
      setError(
        `Ya alcanzaste el límite de ${DAILY_CONTACT_LIMIT} mensajes diarios desde el formulario web. Si necesitas comunicarte urgente, escríbenos por WhatsApp o a ${resolvedEmail}.`
      );
      return;
    }

    const now = Date.now();
    if (now - lastSubmitAtRef.current < SUBMIT_COOLDOWN_MS) {
      setError(
        "Espera unos segundos antes de enviar otro mensaje para evitar envíos duplicados."
      );
      return;
    }

    const cleanName = stripControlChars(name).trim();
    const cleanEmail = stripControlChars(email).trim();
    const cleanMessage = normalizeMultiline(message).trim();

    if (cleanName.length < 2 || cleanName.length > MAX_NAME_LENGTH) {
      setError("Ingresa un nombre válido (entre 2 y 100 caracteres).");
      return;
    }

    if (!isValidEmail(cleanEmail)) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }

    if (
      cleanMessage.length < MIN_MESSAGE_LENGTH ||
      cleanMessage.length > MAX_MESSAGE_LENGTH
    ) {
      setError(
        `Tu mensaje debe tener entre ${MIN_MESSAGE_LENGTH} y ${MAX_MESSAGE_LENGTH} caracteres.`
      );
      return;
    }

    if (!acceptedPolicy) {
      setError("Debes aceptar la Política de Privacidad para continuar.");
      return;
    }

    const submittedAt = new Date(now);
    const audit: ConsentAudit = {
      acceptedPolicy: true,
      openedPolicy,
      acceptMarketing,
      timestampChile: formatChileTimestamp(submittedAt),
      timestampIso: submittedAt.toISOString(),
      policyVersion: COOKIE_CONSENT_VERSION,
      cookiesSummary: getCookiesSummary(),
    };

    setError("");
    setStatus("sending");

    try {
      await submitWebContact({
        name: cleanName,
        email: cleanEmail,
        message: cleanMessage,
        website,
        consent: {
          aceptoPoliticaPrivacidad: "Sí",
          abrioPoliticaPrivacidad: audit.openedPolicy
            ? "Sí (abrió el documento)"
            : "No",
          aceptoComunicacionesComerciales: audit.acceptMarketing ? "Sí" : "No",
          preferenciasCookies: audit.cookiesSummary,
          fechaHoraConsentimientoChile: audit.timestampChile,
          fechaConsentimientoUTC: audit.timestampIso,
          versionPolitica: audit.policyVersion,
        },
      });

      lastSubmitAtRef.current = now;
      incrementTodayContactCount();
      setStatus("success");
    } catch (err) {
      setStatus("error");
      if (err instanceof OficinaApiError && err.status >= 400 && err.status < 500) {
        if (err.status === 429) {
          incrementTodayContactCount();
        }
        setError(err.message);
        return;
      }
      // Respaldo: abrir cliente de correo solo si la Oficina IA no esta accesible en ese instante
      setError(
        `No pudimos conectar con el servidor en este momento. Intenta nuevamente, escríbenos por el Chat IA o directamente a ${resolvedEmail}.`
      );
      window.open(
        buildMailtoUrl(
          resolvedEmail,
          cleanName,
          cleanEmail,
          cleanMessage,
          audit
        ),
        "_self"
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-8 text-center"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-600/25">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.75}
            stroke="currentColor"
            className="h-7 w-7"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
        </div>
        <p className="mt-5 text-lg font-bold text-emerald-950">
          {successMessage ?? "¡Mensaje enviado con éxito!"}
        </p>
        <p className="mt-2 text-sm text-emerald-800/80">
          Te contactaremos a la brevedad bajo estricta confidencialidad.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex items-center rounded-xl border border-emerald-600 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-50"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  const inputClass =
    "mt-1.5 block w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-all focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/15";

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Sitio web</label>
          <input
            id="contact-website"
            name="_gotcha"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-slate-700"
            >
              Nombre
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              minLength={2}
              maxLength={MAX_NAME_LENGTH}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
              placeholder="Tu nombre completo"
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-slate-700"
            >
              Correo electrónico
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={MAX_EMAIL_LENGTH}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              placeholder="tu@empresa.cl"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="contact-message"
              className="block text-sm font-semibold text-slate-700"
            >
              Mensaje
            </label>
            <span className="font-mono text-[11px] text-slate-400">
              {message.length}/{MAX_MESSAGE_LENGTH}
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={MIN_MESSAGE_LENGTH}
            maxLength={MAX_MESSAGE_LENGTH}
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={inputClass}
            placeholder="Cuéntanos sobre tu proyecto, objetivos y plazos estimados..."
          />
        </div>

        <div className="space-y-3 pt-1">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="acceptedPolicy"
              checked={acceptedPolicy}
              onChange={(e) => {
                setAcceptedPolicy(e.target.checked);
                if (e.target.checked) setError("");
              }}
              className="mt-0.5 h-4 w-4 flex-none rounded border-slate-300 text-emerald-600 focus:ring-emerald-500/20"
            />
            <span className="text-sm leading-snug text-slate-600">
              He leído y acepto la{" "}
              <button
                type="button"
                onClick={() => {
                  setLocalOpenedPolicy(true);
                  if (onOpenPrivacyPolicy) {
                    onOpenPrivacyPolicy();
                  } else {
                    setShowPolicy(true);
                  }
                }}
                className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-800"
              >
                Política de Privacidad
              </button>{" "}
              para el tratamiento confidencial de mis datos de contacto{" "}
              <span className="text-red-500">*</span>
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="acceptMarketing"
              checked={acceptMarketing}
              onChange={(e) => setAcceptMarketing(e.target.checked)}
              className="mt-0.5 h-4 w-4 flex-none rounded border-slate-300 text-emerald-600 focus:ring-emerald-500/20"
            />
            <span className="text-sm leading-snug text-slate-600">
              Deseo recibir información técnica y comunicaciones de CFMC
              WebCompany (Opcional · revocable en cualquier momento)
            </span>
          </label>

          {error ? (
            <p
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
            >
              {error}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={status === "sending"}
            className="btn-shine inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-emerald-700/25 transition-all duration-200 hover:-translate-y-0.5 hover:from-emerald-700 hover:to-teal-800 hover:shadow-lg hover:shadow-emerald-700/30 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {status === "sending" ? "Enviando mensaje..." : "Enviar mensaje"}
            {status !== "sending" ? (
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
            ) : null}
          </button>
          <p className="text-xs text-slate-500">
            Tratamos tu consulta bajo estricta confidencialidad (Ley N° 21.719).
          </p>
        </div>
      </form>

      {!onOpenPrivacyPolicy && showPolicy ? (
        <PrivacyPolicyModal
          onClose={() => setShowPolicy(false)}
          contactEmail={resolvedEmail}
        />
      ) : null}
    </>
  );
}
