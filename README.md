# CFMC WebCompany SpA — Sitio web

Sitio corporativo de **CFMC WebCompany SpA** (Talca, Chile): desarrollo de software a medida, sitios web, aplicaciones móviles y consultoría tecnológica.

Landing page de una sola página (Inicio, Servicios, Sobre Nosotros, Contacto) construida con Next.js y administrada con **TinaCMS**, para que el contenido se edite desde `/admin` sin tocar código.

## Stack

| Capa | Tecnología |
| --- | --- |
| Framework | [Next.js 15](https://nextjs.org) (App Router, React 19) |
| Estilos | [Tailwind CSS v4](https://tailwindcss.com) |
| CMS | [TinaCMS](https://tina.io) (contenido en JSON versionado en git) |
| Lenguaje | TypeScript (modo estricto) |
| Formulario | [Formspree](https://formspree.io) |

## Requisitos

- Node.js 18.18 o superior
- npm 9 o superior

## Puesta en marcha

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000). TinaCMS levanta además su datalayer en el puerto `9000`.

> El panel de edición queda en [http://localhost:3000/admin](http://localhost:3000/admin).

## Scripts disponibles

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Desarrollo con TinaCMS + Next.js |
| `npm run build` | Build de producción (incluye la compilación de TinaCMS) |
| `npm start` | Sirve el build estático (`out/`) en local |
| `npm run preview` | Sirve `out/` con `wrangler dev` (aplica `public/_headers` como en el Worker) |
| `npm run lint` | ESLint sobre el código del proyecto |
| `npm run typecheck` | Chequeo de tipos sin generar archivos |

## Estructura del proyecto

```
├── .nvmrc                    # Versión de Node (22) que usan los builds de Cloudflare Pages
├── next.config.ts            # `output: "export"` → salida estática para Cloudflare Pages
├── content/                  # Contenido administrable (TinaCMS)
│   ├── about/index.json      # Sección Sobre Nosotros
│   ├── contact/index.json    # Sección Contacto
│   ├── home/index.json       # Hero / Inicio
│   ├── services/*.json       # Un archivo por servicio
│   └── settings/index.json   # Nombre, logo, SEO, redes sociales
├── public/
│   ├── _headers              # Headers de seguridad y caché (los lee Cloudflare Pages)
│   └── admin/                # Build del panel de TinaCMS (generado)
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Layout raíz, fuentes y metadata SEO
│   │   ├── page.tsx          # Única página; consulta TinaCMS en servidor
│   │   └── globals.css       # Tailwind y estilos globales
│   ├── components/
│   │   ├── Header.tsx        # Navegación fija (desktop + móvil)
│   │   ├── Hero.tsx          # Sección de inicio
│   │   ├── Services.tsx      # Grilla de servicios
│   │   ├── About.tsx         # Misión, visión y valores
│   │   ├── Contact.tsx       # Datos de contacto + formulario
│   │   ├── ContactForm.tsx   # Formulario (Formspree)
│   │   ├── Footer.tsx        # Pie de página
│   │   ├── PrivacyPolicyModal.tsx
│   │   ├── TinaField.tsx     # Helper para edición contextual
│   │   └── HomePage.tsx      # Composición de secciones (cliente)
│   └── lib/
│       └── tina.ts           # Consultas y tipos del CMS
└── tina/
    ├── config.ts             # Esquema de colecciones del CMS
    └── __generated__/        # Código generado por TinaCMS
```

## Formulario de contacto

Los mensajes llegan al correo **contactocfmcweb@gmail.com** a través de [Formspree](https://formspree.io).

1. Creá una cuenta gratis en Formspree usando ese correo.
2. Creá un formulario nuevo; Formspree te da un ID (aparece en la URL: `https://formspree.io/f/ABC123xyz`).
3. Creá un archivo `.env` en la raíz (usá `.env.example` como plantilla) y definí:

   ```
   NEXT_PUBLIC_FORMSPREE_ID=ABC123xyz
   ```

4. Reiniciá el servidor de desarrollo.

Mientras esa variable no esté definida, el formulario abre el cliente de correo del visitante con destino al correo configurado en TinaCMS (`contactocfmcweb@gmail.com`, funciona como respaldo sin configuración).

> Nota: el plan gratuito de Formspree envía copias de cada envío para activar el formulario. La primera vez que llegue un mensaje hay que confirmar el correo.

## Edición de contenido (TinaCMS)

- **En desarrollo**: `npm run dev` y entrá a `/admin`.
- **En producción**: conectá el repositorio a [app.tinacms.org](https://app.tinacms.org). Los valores `NEXT_PUBLIC_TINA_CLIENT_ID` y `TINA_TOKEN` los genera TinaCMS al vincular el proyecto; van en las variables de entorno del hosting (ver `.env.example`).

El contenido vive en `content/` como JSON: cada cambio editado desde el CMS queda como commit en git, así que el texto del sitio está versionado junto al código.

## Campos de imágenes opcionales en el CMS

Estos campos están conectados en los componentes y se muestran automáticamente cuando subes una imagen desde `/admin`:

- `settings.logo` — logo en el encabezado (si está vacío muestra el ícono "C").
- `home.heroImage` — imagen/banner lateral en la sección Hero.
- `about.image` — imagen en la sección Sobre Nosotros.

## Deploy (Cloudflare Pages)

El sitio es **100% estático**: `next.config.ts` usa `output: "export"`, no hay SSR, API routes ni middleware, así que se publica como export estático en Cloudflare Pages. **No se necesita OpenNext ni Workers.**

El flujo de edición sigue siendo TinaCloud: guardás desde `/admin` → TinaCloud hace commit a GitHub → Cloudflare Pages vuelve a construir y publicar.

### Configuración en el dashboard

1. **Workers & Pages > Create > Pages > Connect to Git** → seleccionar este repositorio.
2. **Settings > Builds & deployments** (build settings):

   | Campo | Valor |
   | --- | --- |
   | Framework preset | *Next.js (Static HTML Export)* o *None* |
   | Build command | `npm run build` |
   | Build output directory | `out` |
   | Root directory | *(vacío)* |

   `npm run build` ejecuta `tinacms build -c "cross-env NODE_ENV=production next build"`: primero compila el panel en `public/admin` (horneando el `NEXT_PUBLIC_TINA_CLIENT_ID`) y después construye Next, que prerenderiza la página consultando TinaCloud y deja todo en `out/`.

   > **Por qué `cross-env NODE_ENV=production`**: TinaCMS usa Vite y deja `NODE_ENV=development` en el entorno que hereda el subcomando. Con Next 15 eso rompe el prerender de `/404` (`<Html> should not be imported outside of pages/_document`). Fijarlo al invocar `next build` hace que el build funcione igual en local, en Cloudflare y en Vercel.

3. **Settings > Environment variables** — cargar en **Production *y* Preview**:

   | Variable | Valor | Obligatoria |
   | --- | --- | --- |
   | `NEXT_PUBLIC_TINA_CLIENT_ID` | client ID de TinaCloud | **Sí** |
   | `TINA_TOKEN` | content token de TinaCloud | **Sí** |
   | `NEXT_PUBLIC_FORMSPREE_ID` | ID del formulario de Formspree | Recomendada |
   | `TINA_BRANCH` | `main` | No (default `main`) |
   | `NODE_OPTIONS` | `--max-old-space-size=4096` | No (evita "heap out of memory") |

   Sin `NEXT_PUBLIC_TINA_CLIENT_ID` / `TINA_TOKEN` el build **falla**: `tinacms build` genera un cliente apuntando a un clientId nulo. La versión de Node la fija `.nvmrc` (22), así que no hace falta tocarla en el dashboard.
   Cloudflare inyecta solo `CI`, `CF_PAGES`, `CF_PAGES_BRANCH`, `CF_PAGES_COMMIT_SHA` y `CF_PAGES_URL`: **no** hay que crearlas.

4. **Después del primer deploy**: en [app.tina.io](https://app.tina.io), abrir el proyecto → *Settings* → **Site URL** y poner el dominio nuevo (`https://<proyecto>.pages.dev` o el dominio propio).
5. Opcional: desactivar el proyecto de Vercel para evitar builds duplicados.

### Verificación

**Local**

```bash
npm ci
npm run build      # debe terminar sin errores y dejar out/index.html y out/admin/index.html
npm start          # sirve out/ en http://localhost:3000
```

- `/` muestra el contenido real (no HTML vacío) y `/admin` carga el panel sin el placeholder *"Failed loading TinaCMS assets"*.
- Con un `.env` (copia de `.env.example`), el build hornea tu clientId en `public/admin/assets/index-*.js`: verificalo con `grep -l "<tu-client-id>" out/admin/assets/index-*.js`.
- `npm run preview` sirve `out/` con `wrangler pages dev` aplicando `public/_headers`, igual que en producción.
- `npm run dev` mantiene el panel de edición en local (`http://localhost:3000/admin`).

**En producción**

1. El build log de Pages debe mostrar *"Tina build complete"* y luego `next build` sin errores.
2. `https://<proyecto>.pages.dev/` muestra el título SEO y el texto del hero; `curl -I` devuelve `x-content-type-options: nosniff` y el `cache-control` de `/_next/static/*`.
3. `https://<proyecto>.pages.dev/admin` → login con GitHub → editar un campo → **Guardar** → debe crear un commit en GitHub → Pages reconstruye → recargar y ver el cambio publicado.
4. Si el build regenera `tina-lock.json` o `public/admin` con diferencias, commitearlos junto con el contenido.

## Licencia

Todos los derechos reservados — © CFMC WebCompany SpA.
