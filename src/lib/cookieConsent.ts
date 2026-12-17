export const COOKIE_CONSENT_STORAGE_KEY = "cfmc_cookie_consent_v1";
export const COOKIE_CONSENT_VERSION = "2026-12";
export const COOKIE_CONSENT_EVENT = "cfmc-cookie-consent-change";

export const COOKIE_CONSENT_UNSET = "__unset__";
export const COOKIE_CONSENT_SERVER = "__server__";

const MAX_STORAGE_PAYLOAD_LENGTH = 512;

export type CookiePreferences = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
  version: string;
};

export function readCookieConsentRaw(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw || raw.length > MAX_STORAGE_PAYLOAD_LENGTH) return null;
    return raw;
  } catch {
    return null;
  }
}

export function parseCookieConsent(
  raw: string | null
): CookiePreferences | null {
  if (
    !raw ||
    raw === COOKIE_CONSENT_UNSET ||
    raw === COOKIE_CONSENT_SERVER ||
    raw.length > MAX_STORAGE_PAYLOAD_LENGTH
  ) {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return null;
    const record = parsed as Record<string, unknown>;
    if (
      record.necessary !== true ||
      typeof record.analytics !== "boolean" ||
      typeof record.marketing !== "boolean" ||
      typeof record.updatedAt !== "string" ||
      record.updatedAt.length > 40 ||
      record.version !== COOKIE_CONSENT_VERSION
    ) {
      return null;
    }
    return {
      necessary: true,
      analytics: record.analytics,
      marketing: record.marketing,
      updatedAt: record.updatedAt,
      version: record.version,
    };
  } catch {
    return null;
  }
}

export function getCookieConsent(): CookiePreferences | null {
  return parseCookieConsent(readCookieConsentRaw());
}

export function hasCookieConsent(category: "analytics" | "marketing"): boolean {
  const consent = getCookieConsent();
  return consent ? consent[category] : false;
}

export function saveCookieConsent(selection: {
  analytics: boolean;
  marketing: boolean;
}): CookiePreferences {
  const preferences: CookiePreferences = {
    necessary: true,
    analytics: selection.analytics,
    marketing: selection.marketing,
    updatedAt: new Date().toISOString(),
    version: COOKIE_CONSENT_VERSION,
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(
        COOKIE_CONSENT_STORAGE_KEY,
        JSON.stringify(preferences)
      );
    } catch {
      // Si el navegador bloquea localStorage, igual notificamos en memoria.
    }
    window.dispatchEvent(
      new CustomEvent<CookiePreferences>(COOKIE_CONSENT_EVENT, {
        detail: preferences,
      })
    );
  }

  return preferences;
}

export function resetCookieConsent(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
  } catch {
    // Ignoramos bloqueos de almacenamiento privado.
  }
  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT));
}

export function subscribeCookieConsent(
  onStoreChange: () => void
): () => void {
  if (typeof window === "undefined") return () => {};

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === COOKIE_CONSENT_STORAGE_KEY) {
      onStoreChange();
    }
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(COOKIE_CONSENT_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(COOKIE_CONSENT_EVENT, onStoreChange);
  };
}

export function getCookieConsentSnapshot(): string {
  return readCookieConsentRaw() ?? COOKIE_CONSENT_UNSET;
}

export function getCookieConsentServerSnapshot(): string {
  return COOKIE_CONSENT_SERVER;
}
