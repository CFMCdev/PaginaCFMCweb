"use client";

import { useEffect } from "react";

export function TermsModal({
  onClose,
  companyName = "CFMC WebCompany SpA",
  contactEmail = "cfmcwebcompany@gmail.com",
  contactPhone,
  contactAddress,
  contactCity,
  contactSchedule,
}: {
  onClose: () => void;
  companyName?: string;
  contactEmail?: string | null;
  contactPhone?: string | null;
  contactAddress?: string | null;
  contactCity?: string | null;
  contactSchedule?: string | null;
}) {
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

  const email = contactEmail?.trim() || "cfmcwebcompany@gmail.com";
  const fullAddress = [contactAddress, contactCity].filter(Boolean).join(" — ");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="terms-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
          <h2
            id="terms-modal-title"
            className="text-xl font-bold text-gray-900"
          >
            Términos de Uso e Información Legal
          </h2>
          <button
            type="button"
            aria-label="Cerrar términos de uso"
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

        <div className="space-y-6 px-6 py-6 text-sm leading-relaxed text-gray-700">
          <div>
            <h3 className="font-semibold text-gray-900">
              1. Identificación del Proveedor (Ley N° 19.496)
            </h3>
            <p className="mt-2">
              Este sitio web es operado por <strong>{companyName.trim()}</strong>
              {fullAddress ? `, con domicilio en ${fullAddress}` : ""}.
            </p>
            <ul className="mt-2 space-y-1 text-gray-600">
              <li>
                <strong>Correo oficial de contacto:</strong>{" "}
                <a
                  href={`mailto:${email}`}
                  className="font-medium text-emerald-600 underline hover:text-emerald-700"
                >
                  {email}
                </a>
              </li>
              {contactPhone ? (
                <li>
                  <strong>Teléfono:</strong> {contactPhone}
                </li>
              ) : null}
              {contactSchedule ? (
                <li>
                  <strong>Horario de atención:</strong> {contactSchedule}
                </li>
              ) : null}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              2. Objeto del Sitio y Contratación de Servicios
            </h3>
            <p className="mt-2">
              El presente sitio web tiene carácter informativo y sirve como
              canal de contacto y solicitud de cotizaciones para servicios de
              desarrollo de software, soluciones web, aplicaciones y consultoría
              tecnológica. Este sitio no procesa pagos ni ventas directas en
              línea; toda prestación de servicios se acuerda mediante propuesta
              comercial formal con detalle de alcances, plazos, precios e
              impuestos aplicables conforme a la normativa chilena vigente.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              3. Propiedad Intelectual (Ley N° 17.336)
            </h3>
            <p className="mt-2">
              Todos los contenidos de este sitio web —incluyendo textos,
              diseños, estructura, gráficos, logotipos y código fuente— son
              propiedad de {companyName.trim()} o se utilizan bajo licencia de
              sus respectivos titulares. Queda prohibida su reproducción,
              distribución o modificación no autorizada.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              4. Comunicaciones Comerciales (Art. 28 B, Ley N° 19.496)
            </h3>
            <p className="mt-2">
              Solo enviaremos comunicaciones técnicas o promocionales si lo
              autorizas de forma expresa mediante la casilla opcional del
              formulario. Puedes solicitar la suspensión inmediata de dichas
              comunicaciones en cualquier momento escribiendo a{" "}
              <a
                href={`mailto:${email}`}
                className="font-medium text-emerald-600 underline hover:text-emerald-700"
              >
                {email}
              </a>
              .
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              5. Responsabilidad y Legislación Aplicable
            </h3>
            <p className="mt-2">
              Hacemos esfuerzos razonables para mantener el sitio disponible y
              actualizado, sin asumir responsabilidad por contenidos de sitios
              externos enlazados. Estos términos se rigen por las leyes de la
              República de Chile y cualquier controversia será sometida a los
              tribunales competentes de la ciudad de Talca.
            </p>
          </div>
        </div>

        <div className="sticky bottom-0 border-t border-gray-200 bg-white px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
