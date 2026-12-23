export const OFICINA_API_BASE = (
  process.env.NEXT_PUBLIC_OFICINA_API_URL?.trim() ||
  "https://oficina.cfmcwebcompany.com"
).replace(/\/+$/, "");

export const CFMC_CHANNELS = {
  whatsappPhone: "+56 9 4920 7976",
  whatsappUrl:
    "https://wa.me/56949207976?text=Hola%20CFMC%2C%20me%20gustar%C3%ADa%20agendar%20una%20reuni%C3%B3n%20por%20Google%20Meet.",
  instagramUrl: "https://www.instagram.com/cfmcwebcompany/",
  messengerUrl: "https://m.me/1556264507562473",
  email: "contactocfmcweb@gmail.com",
} as const;

export type WebChatMessage = {
  id: string;
  direction: "in" | "out";
  body: string;
  created_at?: string;
};

export type CalendarSlot = {
  start_iso: string;
  end_iso: string;
  label: string;
  period?: string;
};

export class OficinaApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function submitWebContact(payload: {
  name: string;
  email: string;
  message: string;
  website?: string;
  consent: Record<string, unknown>;
}): Promise<{ ok: boolean; conversation_id?: string; reply?: string }> {
  const res = await fetch(`${OFICINA_API_BASE}/api/inbox/web/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new OficinaApiError(
      typeof data?.detail === "string"
        ? data.detail
        : "No pudimos enviar tu mensaje a la Oficina IA.",
      res.status
    );
  }
  return data;
}

export async function sendWebChatMessage(payload: {
  session_id: string;
  message: string;
  name?: string;
  email?: string;
}): Promise<{
  ok: boolean;
  reply: string;
  pending_approval?: boolean;
  booking?: { meet_link?: string; start_iso?: string } | null;
  suggested_slots?: CalendarSlot[];
}> {
  const res = await fetch(`${OFICINA_API_BASE}/api/inbox/web/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      typeof data?.detail === "string"
        ? data.detail
        : "No pudimos conectar con el asistente en este momento."
    );
  }
  return data;
}

export async function fetchWebChatHistory(
  sessionId: string
): Promise<WebChatMessage[]> {
  const res = await fetch(
    `${OFICINA_API_BASE}/api/inbox/web/chat/history?session_id=${encodeURIComponent(sessionId)}`,
    { headers: { Accept: "application/json" } }
  );
  if (!res.ok) return [];
  const data = await res.json().catch(() => ({}));
  return Array.isArray(data?.messages) ? data.messages : [];
}

export async function fetchWebCalendarSlots(
  days = 5
): Promise<CalendarSlot[]> {
  const res = await fetch(
    `${OFICINA_API_BASE}/api/inbox/web/slots?days=${days}`,
    { headers: { Accept: "application/json" } }
  );
  if (!res.ok) return [];
  const data = await res.json().catch(() => ({}));
  return Array.isArray(data?.slots) ? data.slots : [];
}

export async function bookWebMeeting(payload: {
  session_id: string;
  start_iso: string;
  end_iso: string;
  label: string;
  name: string;
  email: string;
  reason: string;
}): Promise<{
  ok: boolean;
  meet_link?: string;
  message?: string;
}> {
  const res = await fetch(`${OFICINA_API_BASE}/api/inbox/web/book`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      typeof data?.detail === "string"
        ? data.detail
        : "No pudimos agendar ese horario. Prueba con otro bloque."
    );
  }
  return data;
}
