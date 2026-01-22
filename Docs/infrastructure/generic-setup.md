# Guía de Infraestructura Base (Boilerplate)

Esta guía describe cómo levantar una infraestructura moderna serverless desde cero, agnóstica al negocio específico.
El stack seleccionado prioriza **costo cero** inicial, escalabilidad global y excelente experiencia de desarrollo (DX).

## Stack Tecnológico

1.  **Framework Web**: Astro (Modo Híbrido/Server)
    *   *Por qué*: Rendimiento superior por defecto (HTML estático) con capacidad de "islas" interactivas (React, Vue, etc.) y API routes.
2.  **Runtime & Hosting**: Cloudflare Pages
    *   *Por qué*: Red global de borde (Edge), despliegues atómicos instantáneos, HTTPS automático y capa gratuita generosa.
3.  **Base de Datos & Auth**: Supabase
    *   *Por qué*: PostgreSQL (robusto y estándar), Auth integrado, API instantánea y panel de gestión visual.
4.  **Estilos**: Tailwind CSS
    *   *Por qué*: Desarrollo rápido, sistema de diseño consistente y CSS purgado automáticamente.
5.  **Contenedorización**: Docker
    *   *Por qué*: Entorno de desarrollo reproducible. "Funciona en mi máquina" = "Funciona en todas partes".

---

## 1. Configuración del Entorno Local (Docker)

Para garantizar que todos los desarrolladores tengan el mismo entorno, encapsulamos Node.js en Docker.

**Dockerfile** (`/Dockerfile`):
Imagen ligera de Node que expone el puerto de desarrollo.

```dockerfile
FROM node:20-slim
WORKDIR /app
RUN npm install -g pnpm
EXPOSE 4321
CMD ["pnpm", "run", "dev"]
```

**Docker Compose** (`/docker-compose.yml`):
Orquestador que monta el código local como volumen para *hot-reloading*.

```yaml
services:
  app:
    build: .
    volumes:
      - .:/app
      - /app/node_modules # Evita sobrescribir dependencias linux con las de windows/mac host
    ports:
      - "4321:4321"
    environment:
      - NODE_ENV=development
```

**Comando de inicio**:
```bash
docker-compose up --build
```

---

## 2. Configuración de Cloudflare Pages (Producción)

Cloudflare Pages se conecta a tu repositorio Git y realiza el build automáticamente en cada push.

1.  **Conexión**: Dashboard Cloudflare -> Pages -> Connect to Git.
2.  **Configuración de Build**:
    *   **Framework**: Astro
    *   **Command**: `npm run build`
    *   **Output**: `dist`
3.  **Variables de Entorno**:
    Es crucial configurar las variables sensibles (API Keys, Tokens) en el panel de Cloudflare, ya que no se suben al repositorio.

---

## 3. Integración con Supabase (Backend)

No necesitamos un backend tradicional (Node/Express/Django). Supabase provee la API.

1.  **Cliente**: Usamos la librería oficial `@supabase/supabase-js`.
2.  **Autenticación**:
    *   Habilitar proveedores (Email, Google, Github) en el panel de Supabase.
    *   Configurar las URLs de redirección para que coincidan con el dominio de Cloudflare (`*.pages.dev`).
3.  **Base de Datos**:
    *   Crear tablas en el editor SQL de Supabase.
    *   Habilitar **RLS (Row Level Security)**. Esto es vital: permite que el frontend consulte la DB directamente de forma segura, ya que las reglas SQL deciden qué usuario puede ver qué fila.

---

## 4. Flujo de Desarrollo (CI/CD)

1.  **Local**:
    *   Desarrollar en rama `feature/nueva-funcionalidad`.
    *   Probar en `localhost:4321` (Docker).
2.  **Pull Request**:
    *   Subir cambios a Git.
    *   (Opcional) Cloudflare genera una "Preview Deployment" para esa rama específica.
3.  **Producción**:
    *   Merge a `main`.
    *   Cloudflare despliega automáticamente a producción.

## 5. Seguridad

-   **Tokens**: Nunca comitear archivos `.env`. Usar `.env.example` para referencia.
-   **CORS**: Configurar Supabase para aceptar peticiones solo desde `localhost:4321` y `*.pages.dev`.
-   **Edge**: Al usar Cloudflare Adapter, el código de servidor corre en V8 Isolates (Edge), no en Node completo. Evitar dependencias que requieran sistema de archivos (`fs`) o binarios nativos no soportados.
