
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  // En desarrollo, permitimos que falle silenciosamente o mostramos advertencia
  if (import.meta.env.DEV) {
    console.warn('Faltan variables de entorno de Supabase (PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY)');
  }
}

export const supabase = createClient(
  supabaseUrl || '',
  supabaseKey || ''
);
