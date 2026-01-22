# LITE_STACK: Arquitectura Serverless Gratuita

## 1. Objetivo del Proyecto

El objetivo principal de **LITE_STACK** es proporcionar una plantilla base robusta para levantar sitios web modernos y escalables con funcionalidades de backend (Serverless), utilizando una infraestructura **100% gratuita** y profesional.

Este stack permite llevar tu proyecto a producción obteniendo un dominio `.pages.dev` (provisto por Cloudflare) con certificado SSL automático, base de datos en tiempo real y autenticación segura, sin incurrir en costos de servidores o mantenimiento de infraestructura tradicional.

**Tecnologías Clave:**
- **Frontend**: Astro (Rendimiento máximo y SEO).
- **Hosting & Edge**: Cloudflare Pages (Distribución global).
- **Backend & Auth**: Supabase (Base de datos PostgreSQL y Auth).
- **Estilos**: Tailwind CSS.
- **Entorno Local**: Docker (Consistencia entre desarrolladores).

---

## 2. Guía Paso a Paso (Para Principiantes)

Esta sección resume el proceso de configuración. Para detalles técnicos profundos, revisa la carpeta `Docs/guias/`.

### Paso 1: Entorno de Desarrollo Local (Docker)
No necesitas instalar Node.js ni bases de datos en tu computador, solo Docker.

1.  Instala [Docker Desktop](https://www.docker.com/products/docker-desktop/).
2.  Abre una terminal en la carpeta del proyecto.
3.  Ejecuta:
    ```bash
    docker-compose up --build
    ```
4.  Abre tu navegador en `http://localhost:4321`.
    *   *Nota*: Si modificas el `package.json` (agregas librerías), debes detener el proceso y volver a ejecutar el comando con `--build`.

### Paso 2: Configuración del Backend (Supabase)
Supabase será tu base de datos y sistema de usuarios.

1.  Crea una cuenta gratuita en [Supabase.com](https://supabase.com/).
2.  Crea un "New Project" y asigna una contraseña segura a la base de datos.
3.  Ve a **Settings -> API** y copia:
    *   Project URL
    *   anon public key
4.  En tu proyecto local, renombra `.env.example` a `.env` y pega esas credenciales.

### Paso 3: Despliegue en Cloudflare Pages
Para subir tu sitio a internet:

1.  Sube este código a un repositorio en **GitHub**.
2.  Crea una cuenta en [Cloudflare](https://dash.cloudflare.com/) y ve a **Workers & Pages**.
3.  Selecciona **Create Application -> Pages -> Connect to Git**.
4.  Selecciona tu repositorio.
5.  **IMPORTANTE**: En la sección de configuración de build ("Build settings"), añade las **Variables de Entorno** (Environment Variables) con los mismos valores de tu `.env` (URL y Key de Supabase). Cloudflare no lee tu archivo `.env` local por seguridad.
6.  Haz clic en **Save and Deploy**. Cloudflare te dará una URL única (ej. `tu-proyecto.pages.dev`).

### Paso 4: Configuración Final y CORS
Para que tu backend (Supabase) acepte peticiones desde tu nuevo sitio web:

1.  Ve a tu proyecto en **Supabase -> Authentication -> URL Configuration**.
2.  Añade la URL que te dio Cloudflare (ej. `https://tu-proyecto.pages.dev`) a la lista de **Redirect URLs**.
3.  Esto asegura que el login y las peticiones de datos funcionen correctamente en producción.

---

## 3. Problemas Comunes y Soluciones

### Tailwind CSS v4
Si decides actualizar o reinstalar Tailwind CSS a la versión 4, ten en cuenta que la configuración ha cambiado significativamente para simplificarse:

*   **No se usa `tailwind.config.js` tradicional**: La configuración ahora vive principalmente en el CSS.
*   **Instalación**: Se debe agregar como plugin de Vite (en `astro.config.mjs` si usas la integración de Astro, o en la configuración de Vite).
*   **Importación**: En lugar de las directivas `@tailwind`, ahora se importa el CSS directamente.
*   **Uso**: Agrega `@import "tailwindcss";` al inicio de tu archivo `src/styles/global.css` (o el archivo CSS principal que estés usando). No es necesario crear un archivo de configuración gigante a menos que necesites personalizaciones muy específicas que no se puedan hacer en CSS.

### Problemas de Conexión en Producción
Si tu sitio funciona en local pero falla en Cloudflare (pantalla blanca o errores de red):
1.  **Revisar Variables de Entorno**: El 90% de los errores se deben a que olvidaste agregar `PUBLIC_SUPABASE_URL` o `PUBLIC_SUPABASE_ANON_KEY` en el panel de Cloudflare Pages.
2.  **Logs de Build**: Revisa los logs en el dashboard de Cloudflare para ver si hubo errores durante la compilación (`npm run build`).

### Archivos Ignorados (.gitignore)
Se ha configurado un archivo `.gitignore` para evitar subir archivos sensibles o pesados al repositorio. Nunca fuerces la subida de:
*   `node_modules/`
*   `.env` (¡Contiene tus claves secretas!)
*   `dist/`
*   `.astro/`
