import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://htpcwyppwtesdinxtjwu.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh0cGN3eXBwd3Rlc2Rpbnh0and1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA5NTUzMDAsImV4cCI6MjA4NjUzMTMwMH0.sNTBUGPjrr_OCiKwSF1yNKUbLj-LeSzoQ9T1kusvdwE";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
