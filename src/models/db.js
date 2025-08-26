import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
dotenv.config();

// Admin: para CRUD directo en tablas (usar SERVICE KEY en backend)
export const supabaseAdmin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

// Auth: para login/registro (usar ANON KEY)
export const supabaseAuth = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);
