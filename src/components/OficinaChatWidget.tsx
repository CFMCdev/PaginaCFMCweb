"use client";

import { useEffect, useRef, useState } from "react";
import {
  CFMC_CHANNELS,
  bookWebMeeting,
  fetchWebCalendarSlots,
  fetchWebChatHistory,
  sendWebChatMessage,
  type CalendarSlot,
  type WebChatMessage,
} from "@/lib/oficina";
import { isValidEmail } from "@/lib/security";

const SESSION_STORAGE_KEY = "cfmc_web_chat_session_v1";

function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "web_ssr_session";
  try {
    const existing = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }
    const bytes = new Uint8Array(12);
    window.crypto.getRandomValues(bytes);
    const id =
      "web_" +
      Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, id);
    return id;
  } catch {
    return `web_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  }
}

function renderMessageWithLinks(text: string) {
  const parts = text.split(/(https?:\/\/[^\s]+)/g);
  return parts.map((part, i) => {
    if (/^https?:\/\//.test(part)) {
      return (
        <a
          key={i}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-emerald-700 underline decoration-emerald-400 underline-offset-2 hover:text-emerald-900"
        >
          {part}
        </a>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

type WidgetTab = "chat" | "agenda";

export function OficinaChatWidget() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<WidgetTab>("chat");
  const sessionIdRef = useRef<string>("");
  const [messages, setMessages] = useState<WebChatMessage[]>([
    {
      id: "welcome",
      direction: "out",
      body: "¡Hola! Soy el asistente de CFMC WebCompany. Podemos agendar una reunión por Google Meet de lunes a domingo (10:00 a 22:00 hrs). ¿Qué día y hora te acomoda?",
    },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [chatError, setChatError] = useState("");

  // Agenda directa
  const [slots, setSlots] = useState<CalendarSlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<CalendarSlot | null>(null);
  const [bookName, setBookName] = useState("");
  const [bookEmail, setBookEmail] = useState("");
  const [bookReason, setBookReason] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingResult, setBookingResult] = useState<{
    message: string;
    meetLink?: string;
  } | null>(null);
  const [bookingError, setBookingError] = useState("");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  function ensureSessionId(): string {
    if (!sessionIdRef.current) {
      sessionIdRef.current = getOrCreateSessionId();
    }
    return sessionIdRef.current;
  }

  function loadAgendaSlots() {
    setLoadingSlots(true);
    fetchWebCalendarSlots(5)
      .then((items) => setSlots(items))
      .catch(() => setSlots([]))
      .finally(() => setLoadingSlots(false));
  }

  function handleToggleOpen() {
    const nextOpen = !open;
    setOpen(nextOpen);
    if (nextOpen) {
      const sid = ensureSessionId();
      fetchWebChatHistory(sid)
        .then((hist) => {
          if (hist.length > 0) {
            setMessages(hist);
          }
        })
        .catch(() => {});
      if (tab === "agenda") {
        loadAgendaSlots();
      }
    }
  }

  function handleSelectTab(nextTab: WidgetTab) {
    setTab(nextTab);
    if (nextTab === "agenda") {
      loadAgendaSlots();
    }
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, tab]);

  async function handleSendChat(e: React.FormEvent) {
    e.preventDefault();
    const clean = input.trim();
    if (!clean || sending) return;

    const sid = ensureSessionId();

    const localMsg: WebChatMessage = {
      id: `local_${Date.now()}`,
      direction: "in",
      body: clean,
    };
    setMessages((prev) => [...prev, localMsg]);
    setInput("");
    setChatError("");
    setSending(true);

    try {
      const res = await sendWebChatMessage({
        session_id: sid,
        message: clean,
      });
      if (res.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `reply_${Date.now()}`,
            direction: "out",
            body: res.reply,
          },
        ]);
      } else if (res.pending_approval) {
        setMessages((prev) => [
          ...prev,
          {
            id: `pending_${Date.now()}`,
            direction: "out",
            body: "Recibimos tu mensaje. Un integrante de nuestro equipo te responderá en breve.",
          },
        ]);
      }
    } catch (err) {
      setChatError(
        err instanceof Error
          ? err.message
          : "No pudimos conectar con el asistente. Puedes escribirnos por WhatsApp."
      );
    } finally {
      setSending(false);
    }
  }

  async function handleBook(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedSlot) {
      setBookingError("Selecciona un horario disponible.");
      return;
    }
    if (bookName.trim().length < 2) {
      setBookingError("Ingresa tu nombre.");
      return;
    }
    if (!isValidEmail(bookEmail)) {
      setBookingError("Ingresa un correo electrónico válido para enviarte el enlace de la reunión.");
      return;
    }
    if (bookReason.trim().length < 5) {
      setBookingError("Cuéntanos brevemente el objetivo de la reunión (mínimo 5 caracteres).");
      return;
    }

    const sid = ensureSessionId();

    setBookingError("");
    setBookingLoading(true);
    try {
      const res = await bookWebMeeting({
        session_id: sid,
        start_iso: selectedSlot.start_iso,
        end_iso: selectedSlot.end_iso,
        label: selectedSlot.label,
        name: bookName.trim(),
        email: bookEmail.trim(),
        reason: bookReason.trim(),
      });
      setBookingResult({
        message: res.message || "¡Reunión agendada con éxito!",
        meetLink: res.meet_link,
      });
      setSelectedSlot(null);
      setBookReason("");
    } catch (err) {
      setBookingError(
        err instanceof Error
          ? err.message
          : "No pudimos agendar ese horario. Intenta con otro."
      );
    } finally {
      setBookingLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open ? (
        <div
          role="dialog"
          aria-label="Asistente CFMC WebCompany"
          className="mb-3 flex h-[540px] max-h-[82vh] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-emerald-900/20 bg-white shadow-2xl shadow-emerald-950/25"
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-[#04231c] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <div>
                <p className="text-sm font-bold leading-tight">
                  Oficina IA · CFMC
                </p>
                <p className="text-[11px] text-emerald-200/80">
                  Agenda Google Meet 24/7
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar asistente"
              className="rounded-lg p-1.5 text-emerald-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
              </svg>
            </button>
          </div>

          {/* Tabs */}
          <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50 text-xs font-semibold">
            <button
              type="button"
              onClick={() => handleSelectTab("chat")}
              className={`py-2.5 transition-colors ${
                tab === "chat"
                  ? "border-b-2 border-emerald-600 bg-white text-emerald-800"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              Chat IA
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab("agenda")}
              className={`py-2.5 transition-colors ${
                tab === "agenda"
                  ? "border-b-2 border-emerald-600 bg-white text-emerald-800"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              Agendar Meet
            </button>
          </div>

          {tab === "chat" ? (
            <>
              <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50/70 p-4">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex ${
                      m.direction === "in" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                        m.direction === "in"
                          ? "rounded-br-sm bg-emerald-600 text-white"
                          : "rounded-bl-sm border border-slate-200 bg-white text-slate-800"
                      }`}
                    >
                      {m.direction === "out"
                        ? renderMessageWithLinks(m.body)
                        : m.body}
                    </div>
                  </div>
                ))}
                {sending ? (
                  <div className="flex justify-start">
                    <div className="rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-400">
                      Escribiendo…
                    </div>
                  </div>
                ) : null}
                {chatError ? (
                  <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] text-red-700">
                    {chatError}
                  </p>
                ) : null}
                <div ref={messagesEndRef} />
              </div>

              <form
                onSubmit={handleSendChat}
                className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ej: Quiero agendar mañana a las 16:00"
                  maxLength={1000}
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={sending || !input.trim()}
                  className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
                >
                  Enviar
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 overflow-y-auto p-4">
              {bookingResult ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                  <p className="text-sm font-bold text-emerald-950">
                    ¡Reunión confirmada!
                  </p>
                  <p className="mt-2 whitespace-pre-wrap text-xs text-emerald-900/80">
                    {bookingResult.message}
                  </p>
                  {bookingResult.meetLink ? (
                    <a
                      href={bookingResult.meetLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      Abrir Google Meet
                    </a>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setBookingResult(null)}
                    className="mt-3 block w-full text-xs font-semibold text-emerald-700 underline"
                  >
                    Agendar otra reunión
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBook} className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-700">
                      1. Elige un horario libre (hora Chile)
                    </p>
                    {loadingSlots ? (
                      <p className="mt-2 text-xs text-slate-400">
                        Consultando disponibilidad…
                      </p>
                    ) : slots.length === 0 ? (
                      <p className="mt-2 text-xs text-slate-500">
                        No pudimos cargar horarios ahora. Usa el Chat IA o
                        escríbenos por WhatsApp.
                      </p>
                    ) : (
                      <div className="mt-2 grid max-h-36 grid-cols-1 gap-1.5 overflow-y-auto pr-1">
                        {slots.map((slot) => {
                          const isSelected =
                            selectedSlot?.start_iso === slot.start_iso;
                          return (
                            <button
                              key={slot.start_iso}
                              type="button"
                              onClick={() => setSelectedSlot(slot)}
                              className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                                isSelected
                                  ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                                  : "border-slate-200 bg-white text-slate-700 hover:border-emerald-400"
                              }`}
                            >
                              {slot.label.replace(" (hora Chile)", "")}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 pt-1">
                    <p className="text-xs font-semibold text-slate-700">
                      2. Tus datos para la invitación
                    </p>
                    <input
                      type="text"
                      required
                      value={bookName}
                      onChange={(e) => setBookName(e.target.value)}
                      placeholder="Tu nombre"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      value={bookEmail}
                      onChange={(e) => setBookEmail(e.target.value)}
                      placeholder="tu@correo.cl"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      minLength={5}
                      value={bookReason}
                      onChange={(e) => setBookReason(e.target.value)}
                      placeholder="Objetivo de la reunión (obligatorio, ej: sitio web o sistema)"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                    />
                  </div>

                  {bookingError ? (
                    <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] text-red-700">
                      {bookingError}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={bookingLoading || !selectedSlot}
                    className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 py-2.5 text-xs font-semibold text-white shadow-sm hover:from-emerald-700 hover:to-teal-800 disabled:opacity-50"
                  >
                    {bookingLoading
                      ? "Agendando en Google Calendar…"
                      : "Confirmar Google Meet"}
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Direct channels footer */}
          <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-3.5 py-2 text-[11px] text-slate-500">
            <span>También atendemos por:</span>
            <div className="flex items-center gap-2 font-semibold">
              <a
                href={CFMC_CHANNELS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:underline"
              >
                WhatsApp
              </a>
              <span>·</span>
              <a
                href={CFMC_CHANNELS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:underline"
              >
                IG
              </a>
              <span>·</span>
              <a
                href={CFMC_CHANNELS.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:underline"
              >
                Messenger
              </a>
            </div>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={handleToggleOpen}
        className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-emerald-950/30 ring-2 ring-emerald-400/40 transition-all duration-200 hover:-translate-y-0.5 hover:from-emerald-700 hover:to-teal-800"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        <span>{open ? "Cerrar asistente" : "Agendar Meet · Chat IA"}</span>
      </button>
    </div>
  );
}
