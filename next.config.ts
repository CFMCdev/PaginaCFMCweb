import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: el sitio se prerenderiza en build time y se sirve como
  // HTML estático (Cloudflare Pages). No hay SSR ni API routes en el proyecto,
  // así que nada se pierde con esta salida.
  output: "export",
  // El export estático no incluye el optimizador de imágenes de Next.js.
  // Hoy no se usa next/image, pero queda explícito para que no rompa si se agrega.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
