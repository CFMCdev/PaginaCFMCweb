const ALLOWED_LINK_PROTOCOLS = new Set([
  "https:",
  "http:",
  "mailto:",
  "tel:",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FORMSPREE_ID_REGEX = /^[a-zA-Z0-9_-]{4,32}$/;

/**
 * Elimina caracteres de control ASCII en textos de una sola línea
 * (previene inyección de cabeceras en asuntos mailto: y campos simples).
 */
export function stripControlChars(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, "");
}

/**
 * Normaliza texto multilínea conservando saltos de línea y tabulaciones,
 * pero eliminando caracteres de control no imprimibles.
 */
export function normalizeMultiline(value: string): string {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

export function isValidEmail(email: string): boolean {
  const clean = email.trim();
  return clean.length > 0 && clean.length <= 160 && EMAIL_REGEX.test(clean);
}

export function isValidFormspreeId(id: string | undefined): id is string {
  return Boolean(id && FORMSPREE_ID_REGEX.test(id.trim()));
}

/**
 * Sanitiza URLs provenientes del CMS antes de pasarlas a `href`.
 * Permite anclas locales (#...), rutas internas (/... sin //), y protocolos seguros.
 */
export function sanitizeHref(
  url: string | null | undefined,
  fallback = "#contacto"
): string {
  const trimmed = url ? stripControlChars(url).trim() : "";
  if (!trimmed) return fallback;

  if (trimmed.startsWith("#")) {
    return trimmed;
  }

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (ALLOWED_LINK_PROTOCOLS.has(parsed.protocol)) {
      return parsed.toString();
    }
  } catch {
    return fallback;
  }

  return fallback;
}

/**
 * Sanitiza rutas de imágenes provenientes del CMS antes de pasarlas a `src`.
 * Permite rutas internas (/uploads/...) y URLs HTTPS (por ejemplo assets.tina.io).
 */
export function sanitizeImageSrc(
  src: string | null | undefined
): string | null {
  const trimmed = src ? stripControlChars(src).trim() : "";
  if (!trimmed) return null;

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    return null;
  }

  return null;
}

export function sanitizePhoneHref(
  phone: string | null | undefined
): string | undefined {
  if (!phone) return undefined;
  const cleaned = phone.replace(/[^\d+]/g, "");
  const digits = cleaned.replace(/\D/g, "");
  if (digits.length < 6) return undefined;
  return `tel:${cleaned}`;
}

export function sanitizeEmailHref(
  email: string | null | undefined
): string | undefined {
  if (!email) return undefined;
  const cleaned = stripControlChars(email).trim();
  if (!isValidEmail(cleaned)) return undefined;
  return `mailto:${cleaned}`;
}

/**
 * Serializa datos JSON-LD escapando caracteres que podrían romper un bloque <script>.
 */
export function serializeSafeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
