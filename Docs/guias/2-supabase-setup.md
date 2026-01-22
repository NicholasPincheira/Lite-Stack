# Guía de Configuración de Supabase

Supabase es nuestra base de datos y servicio de autenticación (Backend-as-a-Service).

## 1. Crear Proyecto en Supabase

1.  Ve a [supabase.com](https://supabase.com/) y regístrate (es gratis).
2.  Crea un "New Project".
3.  Asigna un nombre (ej. `gestor-pro`), una contraseña segura para la base de datos y selecciona la región más cercana (ej. `Sao Paulo` para Latam).

## 2. Obtener Credenciales

Una vez creado el proyecto, ve a **Settings** (ícono de engranaje) -> **API**.

Necesitarás copiar dos valores:
1.  **Project URL**: `https://xxxxxxxx.supabase.co`
2.  **anon public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

## 3. Configurar Variables de Entorno

1.  En la raíz de tu proyecto local, renombra el archivo `.env.example` a `.env` (si no lo has hecho).
2.  Pega tus credenciales:

    ```env
    PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
    PUBLIC_SUPABASE_ANON_KEY=tu-clave-anonima-publica
    ```

## 4. Configuración de Autenticación (Auth)

1.  En el panel de Supabase, ve a **Authentication** -> **URL Configuration**.
2.  En **Site URL**, pon la URL de tu producción (ej. `https://tu-proyecto.pages.dev`).
3.  En **Redirect URLs**, añade:
    *   `http://localhost:4321` (para desarrollo local).
    *   `https://tu-proyecto.pages.dev` (y cualquier subruta necesaria).

## 5. Base de Datos (SQL Editor)

Para el sistema de pedidos y usuarios, deberás crear las tablas. Puedes usar el **SQL Editor** de Supabase.

Ejemplo básico para crear tabla de perfiles (opcional, Supabase ya maneja usuarios en `auth.users`):

```sql
create table public.profiles (
  id uuid references auth.users not null,
  full_name text,
  avatar_url text,
  role text default 'user',
  primary key (id)
);

alter table public.profiles enable row level security;
```
