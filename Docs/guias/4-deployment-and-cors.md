# Guía de Despliegue y CORS (Producción)

Al no tener un dominio propio por ahora, usaremos la URL que provee Cloudflare Pages (`*.pages.dev`) o la IP directa si fuera un VPS (pero en este caso es Serverless).

## 1. Flujo de Despliegue (Git)

El despliegue es continuo (CD). Cada vez que hagas `push` a la rama `main` (o `master`), Cloudflare Pages detectará el cambio y reconstruirá el sitio automáticamente.

1.  **Subir cambios**:
    ```bash
    git add .
    git commit -m "feat: nueva funcionalidad"
    git push origin main
    ```
2.  **Verificar**: Ve al dashboard de Cloudflare para ver el progreso del build.

## 2. Configuración de CORS en Supabase

Cross-Origin Resource Sharing (CORS) es una medida de seguridad que impide que otros sitios web llamen a tu API/Base de datos. Debes autorizar a tu dominio de Cloudflare.

1.  Ve a tu proyecto en **Supabase**.
2.  Entra a **Authentication** -> **URL Configuration**.
3.  Asegúrate de que tu URL de producción (ej. `https://mi-sistema.pages.dev`) esté en la lista de **Redirect URLs**.
4.  Si usas Edge Functions de Supabase (opcional en el futuro), deberás configurar los headers CORS en esas funciones para permitir `Access-Control-Allow-Origin: https://mi-sistema.pages.dev`.

## 3. Uso sin Dominio (pages.dev)

Cloudflare te asigna un subdominio gratuito (`tu-proyecto.pages.dev`).
Esta URL es segura (HTTPS) y es perfectamente válida para producción mientras no tengas un dominio `.com` o `.cl`.

-   **Backend**: Supabase aceptará peticiones desde este dominio siempre que uses la `PUBLIC_SUPABASE_ANON_KEY` y la `PUBLIC_SUPABASE_URL` correctas configuradas en las variables de entorno de Cloudflare.
-   **Cookies/Auth**: Supabase Auth maneja las cookies y tokens automáticamente. Asegúrate de que el sitio cargue siempre por **HTTPS** (Cloudflare lo fuerza por defecto).

## 4. Solución de Problemas de Conexión

Si al subir a producción ves errores de conexión:

1.  **Revisar Logs**: En Cloudflare Dashboard -> Deployments -> View details.
2.  **Variables de Entorno**: Es el error #1. Verifica que `PUBLIC_SUPABASE_URL` no tenga espacios al final y sea idéntica a la de Supabase.
3.  **Consola del Navegador**: Abre F12 -> Network. Si ves errores CORS (rojo), falta agregar la URL en la whitelist de Supabase o hay un problema con los headers.
