import { GitHubRepo, GitHubUser, LanguageStat } from "@/types/github";

export interface PromptData {
  user: GitHubUser;
  topRepos: GitHubRepo[];
  languages: LanguageStat[];
  totalStars: number;
  totalForks: number;
  totalRepos: number;
  recentActivityCount: number;
  accountAgeYears: number;
}

export function buildAnalysisPrompt(data: PromptData): string {
  const { user, topRepos, languages, totalStars, totalForks, totalRepos, recentActivityCount, accountAgeYears } = data;

  // Keep repos compact — just name, language, stars, description snippet
  const repoLines = topRepos
    .slice(0, 8)
    .map((r) => {
      const desc = r.description ? r.description.slice(0, 60) : "no desc";
      const topics = r.topics.slice(0, 3).join(",");
      return `- ${r.name} (${r.language || "?"}, ★${r.stargazers_count}, forks:${r.forks_count}) ${desc}${topics ? ` [${topics}]` : ""}`;
    })
    .join("\n");

  const langLine = languages
    .slice(0, 6)
    .map((l) => `${l.name}:${l.percentage}%`)
    .join(", ");

  return `Analyze this GitHub developer profile. Return JSON only.

Profile: ${user.login}, ${user.name || "N/A"}, ${user.bio || "N/A"}, ${user.company || "N/A"}, ${user.location || "N/A"}
Stats: ${totalRepos} repos, ${totalStars} stars, ${totalForks} forks, ${user.followers} followers, ${recentActivityCount} active repos (30d), ${accountAgeYears}yr account
Languages: ${langLine}
Top repos:
${repoLines}`;
}

export const AI_SYSTEM_PROMPT = `You are an expert engineering talent analyst. Analyze the GitHub profile and return a JSON object with this exact structure:

{"summary":"2-3 sentence professional summary","seniority":"Junior|Mid-Level|Senior|Staff|Principal","seniorityConfidence":0-100,"strengths":[{"title":"str","description":"str","confidence":"high|medium|low"}],"areasForGrowth":["str"],"recommendedRoles":[{"role":"str","fit":"strong|good|moderate","reasoning":"str"}],"skillScores":{"backend":1-10,"frontend":1-10,"architecture":1-10,"cleanCode":1-10,"collaboration":1-10,"openSource":1-10,"consistency":1-10,"devops":1-10,"problemSolving":1-10},"architectureMaturity":"1 sentence","architectureLevel":"beginner|intermediate|advanced|expert","specialization":"primary area","collaborationInsight":"1 sentence","consistencyAnalysis":"1 sentence","hiringSignal":"strong_hire|hire|lean_hire|neutral","hiringReasoning":"1 sentence","topTechnologies":["tech1","tech2","tech3","tech4","tech5"]}

Rules: Be fair, evidence-based. Score 5=average dev. Keep strengths to 3-4 items, roles to 2-3, growth areas to 2-3. Reference specific repos/tech as evidence. Return ONLY valid JSON, no markdown.`;
