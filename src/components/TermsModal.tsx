"use client";

import { useEffect } from "react";
import { sanitizeEmailHref, sanitizePhoneHref } from "@/lib/security";

export function TermsModal({
  onClose,
  companyName = "CFMC WebCompany SpA",
  contactEmail = "contactocfmcweb@gmail.com",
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

  const cleanCompany = companyName.trim();
  const email = contactEmail?.trim() || "contactocfmcweb@gmail.com";
  const emailHref = sanitizeEmailHref(email) ?? "mailto:contactocfmcweb@gmail.com";
  const phoneHref = sanitizePhoneHref(contactPhone);
  const fullAddress = [contactAddress, contactCity].filter(Boolean).join(" — ");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="terms-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
              Leyes N° 17.336 y N° 19.496 · Chile
            </p>
            <h2
              id="terms-modal-title"
              className="mt-0.5 text-xl font-bold text-gray-900"
            >
              Términos de Uso, Propiedad Intelectual y Transparencia Comercial
            </h2>
          </div>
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
              Este sitio web es operado por <strong>{cleanCompany}</strong>
              {fullAddress ? `, con domicilio en ${fullAddress}` : ""}.
            </p>
            <ul className="mt-2 space-y-1 text-gray-600">
              <li>
                <strong>Correo oficial de contacto:</strong>{" "}
                <a
                  href={emailHref}
                  className="font-medium text-emerald-600 underline hover:text-emerald-700"
                >
                  {email}
                </a>
              </li>
              {contactPhone ? (
                <li>
                  <strong>Teléfono:</strong>{" "}
                  {phoneHref ? (
                    <a
                      href={phoneHref}
                      className="font-medium text-emerald-600 underline hover:text-emerald-700"
                    >
                      {contactPhone}
                    </a>
                  ) : (
                    contactPhone
                  )}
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
              2. Objeto del Sitio, Transparencia Comercial y Comercio
              Electrónico (Ley N° 19.496)
            </h3>
            <p className="mt-2">
              El presente sitio web tiene carácter informativo y sirve como
              canal de contacto y solicitud de cotizaciones para servicios de
              desarrollo de software a medida, sitios web, aplicaciones móviles
              y consultoría tecnológica. Este sitio no procesa pagos ni ventas
              directas en línea; toda prestación de servicios se formaliza
              mediante propuesta comercial escrita que detalla con transparencia
              alcances, entregables, plazos, precios e impuestos aplicables.
            </p>
            <p className="mt-2">
              Asimismo, cuando diseñamos y construimos sitios o plataformas con
              venta online para clientes, aplicamos buenas prácticas técnicas
              alineadas con la <strong>Ley N° 19.496</strong> y el Reglamento de
              Comercio Electrónico (DS N° 6/2021): exhibición clara de precios
              totales con impuestos, identificación del proveedor, condiciones
              de despacho, garantía legal y derecho a retracto cuando proceda.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              3. Propiedad Intelectual del Sitio y del Software a Medida (Ley
              N° 17.336)
            </h3>
            <p className="mt-2">
              <strong>Derechos sobre este sitio web:</strong> todos los activos
              propios de esta plataforma —incluyendo textos, identidad visual,
              diseño, arquitectura, componentes, gráficos y código fuente— son
              propiedad intelectual de <strong>{cleanCompany}</strong> o se
              utilizan bajo licencia de sus respectivos titulares conforme a la{" "}
              <strong>Ley N° 17.336</strong>. Queda prohibida su reproducción,
              copia, distribución o modificación sin autorización previa y por
              escrito.
            </p>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
              <li>
                <strong>Código base y arquitectura propia de CFMC:</strong> las
                librerías reutilizables, plantillas, utilidades, metodologías y
                componentes de uso general preexistentes o desarrollados por{" "}
                {cleanCompany} permanecen bajo titularidad de {cleanCompany},
                otorgando al cliente la licencia necesaria para operar el
                proyecto entregado.
              </li>
              <li>
                <strong>Desarrollos a medida para clientes:</strong> la{" "}
                <strong>licencia de uso</strong> o{" "}
                <strong>cesión de derechos patrimoniales</strong> sobre el
                código fuente y entregables creados específicamente por encargo
                se regula de manera expresa y transparente en el contrato o
                propuesta comercial suscrita con cada cliente, respetando las
                licencias de componentes open source y de terceros integrados.
              </li>
            </ul>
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
                href={emailHref}
                className="font-medium text-emerald-600 underline hover:text-emerald-700"
              >
                {email}
              </a>
              .
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              5. Seguridad, Responsabilidad y Legislación Aplicable
            </h3>
            <p className="mt-2">
              Aplicamos medidas técnicas razonables para mantener el sitio
              disponible, seguro y actualizado, sin asumir responsabilidad por
              contenidos o prácticas de sitios externos enlazados. Estos
              términos se rigen por las leyes de la República de Chile y
              cualquier controversia será sometida a los tribunales competentes
              de la ciudad de Talca.
            </p>
          </div>
        </div>

        <div className="sticky bottom-0 border-t border-gray-200 bg-white px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
