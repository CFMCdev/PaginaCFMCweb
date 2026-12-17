import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: el sitio se prerenderiza en build time y se sirve como
  // HTML estático (Cloudflare Workers Static Assets / Pages). No hay SSR ni API routes.
  output: "export",
  // No exponer la cabecera X-Powered-By en ejecuciones locales con servidor Node.
  poweredByHeader: false,
  // No publicar source maps de navegador en producción.
  productionBrowserSourceMaps: false,
  // Ocultar el indicador flotante "N" de desarrollo de Next.js en la esquina inferior izquierda.
  devIndicators: false,
  // El export estático no incluye el optimizador de imágenes de Next.js.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
