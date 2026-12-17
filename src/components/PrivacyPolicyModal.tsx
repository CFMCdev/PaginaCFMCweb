"use client";

import { useEffect } from "react";
import { sanitizeEmailHref } from "@/lib/security";

export function PrivacyPolicyModal({
  onClose,
  companyName = "CFMC WebCompany SpA",
  contactEmail = "contactocfmcweb@gmail.com",
  contactAddress,
  contactCity,
  onOpenCookiePreferences,
}: {
  onClose: () => void;
  companyName?: string;
  contactEmail?: string | null;
  contactAddress?: string | null;
  contactCity?: string | null;
  onOpenCookiePreferences?: () => void;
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
  const fullAddress = [contactAddress, contactCity].filter(Boolean).join(" — ");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-title"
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
              Ley N° 21.719 · Protección de Datos Personales
            </p>
            <h2
              id="privacy-policy-title"
              className="mt-0.5 text-xl font-bold text-gray-900"
            >
              Política de Privacidad y Cookies
            </h2>
          </div>
          <button
            type="button"
            aria-label="Cerrar política de privacidad"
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
          <p>
            <strong>{cleanCompany}</strong> reconoce la importancia de proteger
            la privacidad de las personas que visitan este sitio web y de los
            clientes corporativos que confían en nuestras soluciones digitales.
            Garantizamos el tratamiento lícito, leal, proporcional y transparente
            de los datos personales conforme a la legislación chilena vigente
            (Ley N° 19.628 modificada por la <strong>Ley N° 21.719</strong>{" "}
            sobre Protección de Datos Personales y la{" "}
            <strong>Ley N° 19.496</strong> en lo pertinente).
          </p>

          <div>
            <h3 className="font-semibold text-gray-900">
              1. Responsable del Tratamiento
            </h3>
            <ul className="mt-2 space-y-1 text-gray-600">
              <li>
                <strong>Razón social:</strong> {cleanCompany}
              </li>
              {fullAddress ? (
                <li>
                  <strong>Domicilio:</strong> {fullAddress}
                </li>
              ) : null}
              <li>
                <strong>Correo de contacto y privacidad:</strong>{" "}
                <a
                  href={emailHref}
                  className="font-medium text-emerald-600 underline hover:text-emerald-700"
                >
                  {email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              2. Datos Recopilados, Finalidad y Base de Licitud
            </h3>
            <p className="mt-2">
              Recopilamos los datos personales que entregas voluntariamente en
              el formulario de contacto (nombre, correo electrónico y contenido
              de tu consulta):
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                <strong>Atención de consultas y cotizaciones:</strong> usamos
                tus datos para responder tus solicitudes y preparar propuestas
                técnicas o comerciales (base de licitud: consentimiento expreso
                y ejecución de medidas precontractuales solicitadas por el
                titular).
              </li>
              <li>
                <strong>Comunicaciones técnicas o comerciales (opcional):</strong>{" "}
                solo si marcas libremente la casilla correspondiente, podremos
                enviarte novedades de nuestros servicios (base de licitud:
                consentimiento libre, específico e informado, revocable en
                cualquier momento según el Art. 28 B de la Ley N° 19.496).
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              3. Uso de Cookies y Gestión del Consentimiento
            </h3>
            <p className="mt-2">
              Este sitio emplea <strong>cookies técnicas necesarias</strong>{" "}
              para su funcionamiento básico y para almacenar tu preferencia de
              consentimiento. Las cookies no esenciales (analíticas o de
              marketing) permanecen <strong>desactivadas por defecto</strong> y
              solo se activan cuando otorgas tu consentimiento explícito. Puedes
              modificar o revocar tu preferencia en cualquier momento.
            </p>
            {onOpenCookiePreferences ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCookiePreferences();
                }}
                className="mt-3 inline-flex items-center rounded-lg border border-emerald-600 px-3.5 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-50"
              >
                Administrar preferencias de cookies
              </button>
            ) : null}
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              4. Servicios B2B, Rol de Encargado de Tratamiento y Seguridad
              Proactiva
            </h3>
            <p className="mt-2">
              Mientras que respecto de este sitio web {cleanCompany} actúa como{" "}
              <strong>responsable del tratamiento</strong>, en los proyectos de
              desarrollo de software a medida, mantención o alojamiento cloud
              contratados por clientes empresariales podemos actuar como{" "}
              <strong>encargado de tratamiento</strong>. En dichos casos:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                Tratamos los datos personales exclusivamente bajo las
                instrucciones documentadas y para las finalidades definidas por
                el cliente responsable.
              </li>
              <li>
                Aplicamos estrictos deberes de confidencialidad, principio de
                minimización de datos y privacidad desde el diseño.
              </li>
              <li>
                Implementamos medidas técnicas y organizativas de seguridad
                proactiva: cifrado en tránsito (HTTPS/HSTS), cabeceras de
                seguridad HTTP/CSP, validación y sanitización de entradas,
                aislamiento de secretos y control de accesos.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              5. Proveedores Tecnológicos y Transferencia Internacional
            </h3>
            <p className="mt-2">
              Para entregar el sitio de forma segura y gestionar los mensajes
              del formulario de contacto utilizamos infraestructura y servicios
              tecnológicos de terceros (como Cloudflare para la publicación web
              y Formspree para el envío de formularios), cuyos servidores pueden
              ubicarse fuera de Chile. Adoptamos resguardos contractuales y
              técnicos razonables para proteger la confidencialidad e integridad
              de la información. No vendemos ni comercializamos tus datos
              personales.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              6. Plazo de Conservación
            </h3>
            <p className="mt-2">
              Conservamos tus datos únicamente durante el tiempo necesario para
              atender tu consulta, mantener una eventual relación contractual o
              cumplir obligaciones legales aplicables, tras lo cual serán
              eliminados o anonimizados de forma segura.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              7. Derechos de los Titulares (Ley N° 21.719)
            </h3>
            <p className="mt-2">
              Puedes ejercer en forma gratuita los siguientes derechos
              escribiendo a{" "}
              <a
                href={emailHref}
                className="font-medium text-emerald-600 underline hover:text-emerald-700"
              >
                {email}
              </a>
              :
            </p>
            <ul className="mt-2 space-y-2.5">
              <li>
                <strong>Acceso:</strong> confirmar si tratamos tus datos
                personales y obtener información sobre su origen, finalidad,
                destinatarios y período de conservación.
              </li>
              <li>
                <strong>Rectificación:</strong> solicitar la corrección de datos
                inexactos, desactualizados o incompletos.
              </li>
              <li>
                <strong>Supresión:</strong> pedir la eliminación de tus datos
                cuando ya no sean necesarios para la finalidad que motivó su
                recolección, revoques tu consentimiento o carezcan de base
                legal.
              </li>
              <li>
                <strong>Oposición:</strong> oponerte al tratamiento de tus datos
                en los casos establecidos por la ley, incluyendo comunicaciones
                comerciales o publicitarias.
              </li>
              <li>
                <strong>Portabilidad:</strong> solicitar una copia de los datos
                que nos proporcionaste en un formato estructurado, genérico y
                legible por máquina, o su transmisión a otro responsable cuando
                sea técnicamente procedente.
              </li>
              <li>
                <strong>Bloqueo temporal:</strong> solicitar la suspensión
                temporal del tratamiento mientras se resuelve una solicitud de
                rectificación, supresión u oposición.
              </li>
              <li>
                <strong>Revocación del consentimiento:</strong> retirar tu
                consentimiento en cualquier momento con la misma facilidad con
                que fue otorgado, sin afectar la licitud del tratamiento previo.
              </li>
            </ul>
            <p className="mt-3 text-gray-600">
              <strong>Plazos de respuesta y reclamo:</strong> responderemos tus
              solicitudes en un plazo máximo de{" "}
              <strong>30 días corridos</strong> (prorrogable excepcionalmente
              por 30 días adicionales en casos complejos, previo aviso). Las
              solicitudes de <strong>bloqueo temporal</strong> serán resueltas
              en un plazo máximo de <strong>2 días hábiles</strong>. Además,
              tienes derecho a reclamar ante la{" "}
              <strong>Agencia de Protección de Datos Personales</strong> en caso
              de incumplimiento.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              8. Enlaces Externos y Actualizaciones
            </h3>
            <p className="mt-2">
              Este sitio puede contener enlaces a páginas de terceros respecto
              de las cuales {cleanCompany} no controla sus prácticas de
              privacidad. Cualquier actualización a esta política será publicada
              oportunamente en este mismo sitio web.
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
