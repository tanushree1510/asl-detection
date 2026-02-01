import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Prediction {
  id: string;
  session_id: string;
  predicted_class: string;
  confidence: number;
  image_data?: string;
  created_at: string;
}

export interface UserSession {
  id: string;
  session_id: string;
  first_seen: string;
  last_seen: string;
  prediction_count: number;
}
