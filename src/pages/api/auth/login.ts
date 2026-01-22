import type { APIRoute } from 'astro';
import { DEFAULT_ADMIN_EMAIL, DEFAULT_ADMIN_PASSWORD } from 'astro:env/server';

// NOTA: Para usar astro:env/server primero debemos definir las variables en astro.config.mjs o usar process.env
// Como aún no configuramos el schema de astro:env, usaremos import.meta.env o process.env estándar
// En Astro + Cloudflare Adapter, las env vars están en context.locals.runtime.env o process.env dependiendo del modo

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const data = await request.json();
    const { email, password } = data;

    // Validación básica
    if (!email || !password) {
      return new Response(JSON.stringify({ 
        success: false, 
        message: 'Email y contraseña requeridos' 
      }), { status: 400 });
    }

    // Obtener credenciales desde variables de entorno (Server-side)
    // Soportamos tanto Runtime (Cloudflare) como Build-time (Local/Vite)
    const runtimeEnv = locals?.runtime?.env || {};
    
    const validEmail = runtimeEnv.DEFAULT_ADMIN_EMAIL || import.meta.env.DEFAULT_ADMIN_EMAIL;
    const validPassword = runtimeEnv.DEFAULT_ADMIN_PASSWORD || import.meta.env.DEFAULT_ADMIN_PASSWORD;

    if (email === validEmail && password === validPassword) {
      // Login exitoso
      // Aquí podríamos setear una cookie de sesión o devolver un token JWT simulado
      return new Response(JSON.stringify({ 
        success: true, 
        message: 'Login exitoso',
        // En un caso real, devolveríamos un token o setearíamos una cookie HTTP-Only
      }), { status: 200 });
    } else {
      return new Response(JSON.stringify({ 
        success: false, 
        message: 'Credenciales inválidas' 
      }), { status: 401 });
    }

  } catch (error) {
    return new Response(JSON.stringify({ 
        success: false, 
        message: 'Error procesando la solicitud' 
    }), { status: 500 });
  }
}
