# Guía de Configuración de Cloudflare Pages

Cloudflare Pages hospedará nuestro frontend y ejecutará el código de servidor (SSR) en el Edge.

## 1. Conectar con Git

1.  Asegúrate de haber subido tu código a GitHub o GitLab.
2.  Ve a [Cloudflare Dashboard](https://dash.cloudflare.com/).
3.  Selecciona **Workers & Pages** -> **Create Application** -> **Pages** -> **Connect to Git**.
4.  Selecciona tu repositorio `sistema-gestion`.

## 2. Configuración de Build

Cloudflare detectará automáticamente que es un proyecto Astro, pero verifica estos ajustes:

-   **Framework Preset**: `Astro`
-   **Build command**: `npm run build` (o `pnpm run build` si usas pnpm, Cloudflare lo soporta).
-   **Build output directory**: `dist`

## 3. Variables de Entorno en Producción

Es CRÍTICO configurar las variables de entorno en Cloudflare, ya que el archivo `.env` no se sube al repositorio.

1.  En la configuración del proyecto en Cloudflare, ve a **Settings** -> **Environment variables**.
2.  Añade las mismas variables que tienes en tu `.env` local:
    *   `ADMIN_ACCESS_TOKEN`: (Tu token secreto generado)
    *   `PUBLIC_SUPABASE_URL`: (URL de Supabase)
    *   `PUBLIC_SUPABASE_ANON_KEY`: (Key de Supabase)

## 4. Despliegue

1.  Haz clic en **Save and Deploy**.
2.  Cloudflare clonará el repo, instalará dependencias y construirá el sitio.
3.  En unos segundos, te dará una URL tipo `https://sistema-gestion.pages.dev`.

## Nota sobre Node.js vs Edge

Este proyecto usa el adaptador `@astrojs/cloudflare` en modo `platformProxy`. Esto significa que el código corre en el **Edge Runtime** de Cloudflare (Workerd), no en Node.js tradicional.
Asegúrate de **no** usar librerías nativas de Node.js (como `fs`, `path`, `crypto` nativo) en el código que se ejecuta en el servidor (SSR), ya que fallarán.
