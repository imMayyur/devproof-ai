import { getSupabaseClient } from "@/lib/supabase";
import { AIReport } from "@/types/ai-report";

export interface SavedReport {
  id: string;
  githubUsername: string;
  report: AIReport;
  createdAt: string;
  updatedAt: string;
}

// Save AI report
export async function saveReport(githubUsername: string, report: AIReport): Promise<SavedReport | null> {
  const supabase = getSupabaseClient();

  if (supabase) {
    // Check if report exists for this user
    const { data: existing } = await supabase
      .from("ai_reports")
      .select("id")
      .eq("github_username", githubUsername)
      .limit(1)
      .single();

    if (existing) {
      // Update existing
      const { data, error } = await supabase
        .from("ai_reports")
        .update({ report, updated_at: new Date().toISOString() })
        .eq("github_username", githubUsername)
        .select()
        .single();

      if (error || !data) return null;
      return mapRow(data);
    } else {
      // Insert new
      const { data, error } = await supabase
        .from("ai_reports")
        .insert({ github_username: githubUsername, report })
        .select()
        .single();

      if (error || !data) return null;
      return mapRow(data);
    }
  }

  // Fallback: no persistence without Supabase
  return {
    id: crypto.randomUUID(),
    githubUsername,
    report,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

// Get latest report for a user
export async function getLatestReport(githubUsername: string): Promise<SavedReport | null> {
  const supabase = getSupabaseClient();

  if (!supabase) return null;

  const { data, error } = await supabase
    .from("ai_reports")
    .select("*")
    .eq("github_username", githubUsername)
    .order("updated_at", { ascending: false })
    .limit(1)
    .single();

  if (error || !data) return null;
  return mapRow(data);
}

// Get report history
export async function getReportHistory(githubUsername: string): Promise<SavedReport[]> {
  const supabase = getSupabaseClient();

  if (!supabase) return [];

  const { data, error } = await supabase
    .from("ai_reports")
    .select("*")
    .eq("github_username", githubUsername)
    .order("created_at", { ascending: false })
    .limit(10);

  if (error || !data) return [];
  return data.map(mapRow);
}

function mapRow(row: Record<string, unknown>): SavedReport {
  return {
    id: row.id as string,
    githubUsername: row.github_username as string,
    report: row.report as AIReport,
    createdAt: row.created_at as string,
    updatedAt: row.updated_at as string,
  };
}
