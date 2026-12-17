"use client";

import { useEffect, useState } from "react";
import { TinaField } from "./TinaField";
import { sanitizeImageSrc } from "@/lib/security";
import type { SettingsQuery } from "@/tina/__generated__/types";

const navItems = [
  { label: "Inicio", href: "#inicio", id: "inicio" },
  { label: "Servicios", href: "#servicios", id: "servicios" },
  { label: "Proceso", href: "#proceso", id: "proceso" },
  { label: "Nosotros", href: "#sobre-nosotros", id: "sobre-nosotros" },
  { label: "Estándares", href: "#cumplimiento", id: "cumplimiento" },
  { label: "FAQ", href: "#faq", id: "faq" },
  { label: "Contacto", href: "#contacto", id: "contacto" },
];

export function Header({
  siteName,
  logo,
  settings,
}: {
  siteName: string;
  logo?: string | null;
  settings: SettingsQuery["settings"];
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("inicio");
  const logoSrc = sanitizeImageSrc(logo) ?? "/uploads/cfmc-logo.jpg";

  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      setProgress(pct);

      const threshold = scrollY + 140;
      let current = "inicio";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= threshold) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    rafId = window.requestAnimationFrame(updateOnScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-emerald-950/12 bg-white/92 shadow-md shadow-emerald-950/[0.06] backdrop-blur-xl"
          : "border-b border-emerald-950/8 bg-white/80 backdrop-blur-xl"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-emerald-950/5"
      >
        <div
          className="h-full bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-500 transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-6 transition-[height] duration-300 ${
          scrolled ? "h-[3.9rem]" : "h-[4.35rem]"
        }`}
      >
        <TinaField data={settings} field="siteName">
          <a href="#inicio" className="group flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt={`Logo ${siteName.trim()}`}
              className="h-10 w-10 rounded-full object-cover shadow-sm shadow-emerald-950/20 ring-2 ring-emerald-600/25 transition-transform duration-300 group-hover:scale-105"
            />
            <span className="text-[1.05rem] font-bold tracking-tight text-slate-900">
              {siteName.trim()}
            </span>
          </a>
        </TinaField>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-emerald-50 font-semibold text-emerald-800"
                    : "font-medium text-slate-600 hover:bg-emerald-50/70 hover:text-emerald-800"
                }`}
              >
                {item.label}
                {isActive ? (
                  <span
                    aria-hidden
                    className="absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-emerald-600"
                  />
                ) : null}
              </a>
            );
          })}
          <a
            href="#contacto"
            className="btn-shine group ml-3 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-700/25 transition-all duration-200 hover:-translate-y-0.5 hover:from-emerald-700 hover:to-teal-800 hover:shadow-md hover:shadow-emerald-700/35"
          >
            Conversemos
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden
            >
              <path
                fillRule="evenodd"
                d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                clipRule="evenodd"
              />
            </svg>
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 text-slate-700 transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800 md:hidden"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.75}
            stroke="currentColor"
            className="h-5 w-5"
            aria-hidden
          >
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          aria-label="Menú móvil"
          className="border-t border-emerald-950/10 bg-white/95 px-6 py-5 shadow-lg backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-base transition-colors ${
                      isActive
                        ? "bg-emerald-50 font-semibold text-emerald-800"
                        : "font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-3">
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="btn-shine block w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition-colors hover:from-emerald-700 hover:to-teal-800"
              >
                Conversemos
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
