import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function getSupabaseClient() {
  if (!supabaseUrl || !supabaseAnonKey) {
    return null;
  }
  return createClient(supabaseUrl, supabaseAnonKey);
}

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// SQL schema for reference (run in Supabase SQL editor):
/*
CREATE TABLE IF NOT EXISTS ai_reports (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  github_username TEXT NOT NULL,
  report JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_ai_reports_username ON ai_reports(github_username);
CREATE INDEX idx_ai_reports_created ON ai_reports(created_at DESC);

-- Enable RLS
ALTER TABLE ai_reports ENABLE ROW LEVEL SECURITY;

-- Public read for public profiles
CREATE POLICY "Public read" ON ai_reports
  FOR SELECT USING (true);

-- Authenticated insert/update
CREATE POLICY "Auth insert" ON ai_reports
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Auth update" ON ai_reports
  FOR UPDATE USING (true);
*/
