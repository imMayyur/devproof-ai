import { AIReport } from "@/types/ai-report";
import { GitHubStats, GitHubUser } from "@/types/github";

/**
 * Generates a developer report using algorithmic analysis only.
 * No external AI API calls — pure code-based scoring and insights.
 */
export function generateDeveloperReport(user: GitHubUser, stats: GitHubStats): AIReport {
  const scores = calculateSkillScores(user, stats);
  const seniority = estimateSeniority(user, stats, scores);
  const strengths = identifyStrengths(user, stats, scores);
  const areasForGrowth = identifyGrowthAreas(stats, scores);
  const roles = recommendRoles(stats, scores);
  const hiringSignal = calculateHiringSignal(scores, stats);

  const primaryLang = stats.languages[0]?.name || "General";
  const topLangs = stats.languages.slice(0, 3).map((l) => l.name);

  const specialization = determineSpecialization(stats);
  const archLevel = determineArchitectureLevel(stats, scores);

  return {
    summary: generateSummary(user, stats, seniority, specialization),
    seniority: seniority.level,
    seniorityConfidence: seniority.confidence,
    strengths,
    areasForGrowth,
    recommendedRoles: roles,
    skillScores: scores,
    architectureMaturity: generateArchitectureInsight(stats, archLevel),
    architectureLevel: archLevel,
    specialization,
    collaborationInsight: generateCollaborationInsight(user, stats),
    consistencyAnalysis: generateConsistencyInsight(stats),
    hiringSignal: hiringSignal.signal,
    hiringReasoning: hiringSignal.reasoning,
    topTechnologies: stats.languages.slice(0, 5).map((l) => l.name),
  };
}

function calculateSkillScores(user: GitHubUser, stats: GitHubStats): AIReport["skillScores"] {
  const langs = stats.languages.map((l) => l.name.toLowerCase());
  const topics = stats.topRepos.flatMap((r) => r.topics || []).map((t) => t.toLowerCase());
  const descriptions = stats.topRepos.map((r) => (r.description || "").toLowerCase()).join(" ");

  // Backend score
  const backendLangs = ["python", "java", "go", "rust", "c#", "ruby", "php", "kotlin", "scala", "elixir"];
  const backendTopics = ["api", "backend", "server", "database", "graphql", "rest", "microservice"];
  const backendSignal =
    langs.filter((l) => backendLangs.includes(l)).length * 1.5 +
    topics.filter((t) => backendTopics.some((bt) => t.includes(bt))).length;
  const backend = clampScore(3 + backendSignal * 1.2);

  // Frontend score
  const frontendLangs = ["typescript", "javascript", "vue", "svelte", "dart", "css", "html"];
  const frontendTopics = ["react", "nextjs", "frontend", "ui", "web", "tailwind", "component"];
  const frontendSignal =
    langs.filter((l) => frontendLangs.includes(l)).length * 1.2 +
    topics.filter((t) => frontendTopics.some((ft) => t.includes(ft))).length;
  const frontend = clampScore(3 + frontendSignal * 1.2);

  // Architecture score — based on repo count, diversity, complexity signals
  const archSignals =
    (stats.totalRepos > 20 ? 2 : stats.totalRepos > 10 ? 1 : 0) +
    (stats.languages.length > 4 ? 2 : stats.languages.length > 2 ? 1 : 0) +
    (hasComplexitySignals(descriptions, topics) ? 2 : 0) +
    (stats.accountAge > 5 ? 1 : 0);
  const architecture = clampScore(3 + archSignals);

  // Clean code — inferred from documentation, descriptions, topics
  const hasDescriptions = stats.topRepos.filter((r) => r.description && r.description.length > 20).length;
  const hasTopics = stats.topRepos.filter((r) => r.topics && r.topics.length > 0).length;
  const cleanCode = clampScore(3 + hasDescriptions / 2 + hasTopics / 2);

  // Collaboration — stars, forks, followers
  const collabSignal =
    (stats.totalStars > 100 ? 3 : stats.totalStars > 20 ? 2 : stats.totalStars > 5 ? 1 : 0) +
    (stats.totalForks > 50 ? 2 : stats.totalForks > 10 ? 1 : 0) +
    (user.followers > 100 ? 2 : user.followers > 20 ? 1 : 0);
  const collaboration = clampScore(3 + collabSignal);

  // Open source
  const osSignal =
    (stats.totalStars > 50 ? 2 : stats.totalStars > 10 ? 1 : 0) +
    (stats.totalRepos > 15 ? 2 : stats.totalRepos > 5 ? 1 : 0) +
    (stats.totalForks > 20 ? 1 : 0);
  const openSource = clampScore(3 + osSignal);

  // Consistency — recent activity + account age
  const consistencySignal =
    (stats.recentActivity.length > 5
      ? 3
      : stats.recentActivity.length > 2
        ? 2
        : stats.recentActivity.length > 0
          ? 1
          : 0) + (stats.accountAge > 5 ? 2 : stats.accountAge > 2 ? 1 : 0);
  const consistency = clampScore(3 + consistencySignal);

  // DevOps
  const devopsTopics = [
    "docker",
    "kubernetes",
    "ci",
    "cd",
    "terraform",
    "aws",
    "gcp",
    "azure",
    "devops",
    "infra",
    "deploy",
  ];
  const devopsLangs = ["shell", "hcl", "dockerfile", "nix", "makefile"];
  const devopsSignal =
    topics.filter((t) => devopsTopics.some((dt) => t.includes(dt))).length * 1.5 +
    langs.filter((l) => devopsLangs.includes(l)).length;
  const devops = clampScore(3 + devopsSignal);

  // Problem solving — diversity of projects, languages, complexity
  const psSignal =
    (stats.languages.length > 5 ? 2 : stats.languages.length > 3 ? 1 : 0) +
    (stats.totalRepos > 15 ? 2 : stats.totalRepos > 8 ? 1 : 0) +
    (stats.accountAge > 3 ? 1 : 0) +
    (hasComplexitySignals(descriptions, topics) ? 1 : 0);
  const problemSolving = clampScore(3 + psSignal);

  return {
    backend,
    frontend,
    architecture,
    cleanCode,
    collaboration,
    openSource,
    consistency,
    devops,
    problemSolving,
  };
}

function estimateSeniority(user: GitHubUser, stats: GitHubStats, scores: AIReport["skillScores"]) {
  const avgScore = Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length;

  const seniorityPoints =
    (stats.accountAge > 8 ? 4 : stats.accountAge > 5 ? 3 : stats.accountAge > 3 ? 2 : stats.accountAge > 1 ? 1 : 0) +
    (stats.totalRepos > 30 ? 3 : stats.totalRepos > 15 ? 2 : stats.totalRepos > 5 ? 1 : 0) +
    (stats.totalStars > 200 ? 3 : stats.totalStars > 50 ? 2 : stats.totalStars > 10 ? 1 : 0) +
    (user.followers > 100 ? 2 : user.followers > 20 ? 1 : 0) +
    (avgScore > 7 ? 2 : avgScore > 5 ? 1 : 0);

  let level: string;
  let confidence: number;

  if (seniorityPoints >= 12) {
    level = "Principal";
    confidence = 70 + Math.min(seniorityPoints - 12, 5) * 4;
  } else if (seniorityPoints >= 9) {
    level = "Staff";
    confidence = 65 + Math.min(seniorityPoints - 9, 3) * 5;
  } else if (seniorityPoints >= 6) {
    level = "Senior";
    confidence = 60 + Math.min(seniorityPoints - 6, 3) * 5;
  } else if (seniorityPoints >= 3) {
    level = "Mid-Level";
    confidence = 55 + Math.min(seniorityPoints - 3, 3) * 5;
  } else {
    level = "Junior";
    confidence = 50 + seniorityPoints * 5;
  }

  return { level, confidence: Math.min(confidence, 92) };
}

function identifyStrengths(
  user: GitHubUser,
  stats: GitHubStats,
  scores: AIReport["skillScores"],
): AIReport["strengths"] {
  const strengths: AIReport["strengths"] = [];
  const sortedScores = Object.entries(scores).sort(([, a], [, b]) => b - a);

  // Top skill
  const [topSkill, topValue] = sortedScores[0];
  if (topValue >= 6) {
    strengths.push({
      title: `Strong ${formatSkillName(topSkill)} Skills`,
      description: `Demonstrated ${formatSkillName(topSkill).toLowerCase()} proficiency through ${stats.totalRepos} repositories and ${stats.languages.length} languages.`,
      confidence: topValue >= 8 ? "high" : "medium",
    });
  }

  // Activity
  if (stats.recentActivity.length >= 5) {
    strengths.push({
      title: "Highly Active Developer",
      description: `Pushed to ${stats.recentActivity.length} repositories in the last 30 days, showing strong development consistency.`,
      confidence: "high",
    });
  }

  // Community impact
  if (stats.totalStars >= 20) {
    strengths.push({
      title: "Community Recognition",
      description: `Projects have earned ${stats.totalStars.toLocaleString()} stars, indicating valuable open source contributions.`,
      confidence: stats.totalStars > 100 ? "high" : "medium",
    });
  }

  // Language diversity
  if (stats.languages.length >= 5) {
    strengths.push({
      title: "Polyglot Developer",
      description: `Proficient across ${stats.languages.length} languages including ${stats.languages
        .slice(0, 3)
        .map((l) => l.name)
        .join(", ")}.`,
      confidence: "medium",
    });
  }

  // Long-term commitment
  if (stats.accountAge >= 5 && strengths.length < 4) {
    strengths.push({
      title: "Experienced Engineer",
      description: `${stats.accountAge} years on GitHub with sustained contribution history across ${stats.totalRepos} repositories.`,
      confidence: "high",
    });
  }

  return strengths.slice(0, 4);
}

function identifyGrowthAreas(stats: GitHubStats, scores: AIReport["skillScores"]): string[] {
  const areas: string[] = [];
  const sortedScores = Object.entries(scores).sort(([, a], [, b]) => a - b);

  // Lowest scores
  const [weakest] = sortedScores[0];
  areas.push(`Expand ${formatSkillName(weakest).toLowerCase()} experience with dedicated projects`);

  if (stats.recentActivity.length < 3) {
    areas.push("Increase contribution consistency with regular commits");
  }

  const hasDescriptions = stats.topRepos.filter((r) => r.description && r.description.length > 20).length;
  if (hasDescriptions < stats.topRepos.length / 2) {
    areas.push("Add detailed descriptions and documentation to repositories");
  }

  if (stats.languages.length < 3) {
    areas.push("Explore additional programming languages to broaden expertise");
  }

  return areas.slice(0, 3);
}

function recommendRoles(stats: GitHubStats, scores: AIReport["skillScores"]): AIReport["recommendedRoles"] {
  const roles: AIReport["recommendedRoles"] = [];
  const langs = stats.languages.map((l) => l.name.toLowerCase());

  if (scores.backend >= 6 && scores.frontend >= 6) {
    roles.push({
      role: "Full-Stack Engineer",
      fit: scores.backend >= 7 && scores.frontend >= 7 ? "strong" : "good",
      reasoning: `Balanced backend (${scores.backend}/10) and frontend (${scores.frontend}/10) skills across ${stats.languages.length} languages.`,
    });
  }

  if (scores.backend >= 7) {
    roles.push({
      role: "Backend Engineer",
      fit: scores.backend >= 8 ? "strong" : "good",
      reasoning: `Strong backend signals with ${langs.includes("python") || langs.includes("go") || langs.includes("java") ? "systems-level" : "server-side"} language proficiency.`,
    });
  }

  if (scores.frontend >= 7) {
    roles.push({
      role: "Frontend Engineer",
      fit: scores.frontend >= 8 ? "strong" : "good",
      reasoning: `Frontend expertise demonstrated through ${langs.includes("typescript") ? "TypeScript" : "JavaScript"}-based projects.`,
    });
  }

  if (scores.devops >= 6) {
    roles.push({
      role: "DevOps / Platform Engineer",
      fit: scores.devops >= 8 ? "strong" : "good",
      reasoning: `Infrastructure and deployment experience visible in repository tooling.`,
    });
  }

  if (scores.architecture >= 7 && stats.accountAge >= 5) {
    roles.push({
      role: "Staff / Architect",
      fit: scores.architecture >= 8 ? "strong" : "moderate",
      reasoning: `${stats.accountAge} years experience with architecture score of ${scores.architecture}/10.`,
    });
  }

  // Fallback
  if (roles.length === 0) {
    roles.push({
      role: "Software Engineer",
      fit: "good",
      reasoning: `General engineering skills across ${stats.totalRepos} repositories.`,
    });
  }

  return roles.slice(0, 3);
}

function calculateHiringSignal(
  scores: AIReport["skillScores"],
  stats: GitHubStats,
): { signal: AIReport["hiringSignal"]; reasoning: string } {
  const avg = Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length;

  if (avg >= 7.5 && stats.recentActivity.length >= 5) {
    return {
      signal: "strong_hire",
      reasoning: `High skill scores (avg ${avg.toFixed(1)}/10) with strong recent activity across ${stats.recentActivity.length} repos.`,
    };
  }
  if (avg >= 6 && stats.recentActivity.length >= 3) {
    return {
      signal: "hire",
      reasoning: `Solid engineering signals (avg ${avg.toFixed(1)}/10) with consistent recent contributions.`,
    };
  }
  if (avg >= 5) {
    return {
      signal: "lean_hire",
      reasoning: `Developing skills (avg ${avg.toFixed(1)}/10) with growth potential visible in repository history.`,
    };
  }
  return {
    signal: "neutral",
    reasoning: `Limited public signals. More open source activity would strengthen the profile.`,
  };
}

function determineSpecialization(stats: GitHubStats): string {
  const langs = stats.languages.map((l) => l.name.toLowerCase());
  const topics = stats.topRepos.flatMap((r) => r.topics || []).map((t) => t.toLowerCase());

  if (langs.includes("typescript") && topics.some((t) => t.includes("react") || t.includes("next"))) {
    return "Full-Stack Web Development";
  }
  if (langs.includes("python") && topics.some((t) => t.includes("ml") || t.includes("ai") || t.includes("data"))) {
    return "Machine Learning & AI";
  }
  if (langs.includes("rust") || langs.includes("c") || langs.includes("c++")) {
    return "Systems Programming";
  }
  if (langs.includes("go") && topics.some((t) => t.includes("cloud") || t.includes("infra"))) {
    return "Cloud Infrastructure";
  }
  if (topics.some((t) => t.includes("mobile") || t.includes("ios") || t.includes("android"))) {
    return "Mobile Development";
  }
  if (langs.includes("typescript") || langs.includes("javascript")) {
    return "Web Development";
  }
  if (langs.includes("python")) {
    return "Backend Development";
  }
  if (langs.includes("java") || langs.includes("kotlin")) {
    return "Enterprise Software";
  }
  return "Software Engineering";
}

function determineArchitectureLevel(
  stats: GitHubStats,
  scores: AIReport["skillScores"],
): AIReport["architectureLevel"] {
  const archScore = scores.architecture;
  if (archScore >= 8) return "expert";
  if (archScore >= 6) return "advanced";
  if (archScore >= 4) return "intermediate";
  return "beginner";
}

function generateSummary(
  user: GitHubUser,
  stats: GitHubStats,
  seniority: { level: string },
  specialization: string,
): string {
  const name = user.name || user.login;
  const topLang = stats.languages[0]?.name || "multiple languages";

  return `${name} is a ${seniority.level}-level engineer specializing in ${specialization}. With ${stats.totalRepos} repositories, ${stats.totalStars.toLocaleString()} stars, and proficiency in ${topLang}, they demonstrate ${stats.recentActivity.length >= 5 ? "strong" : stats.recentActivity.length >= 2 ? "consistent" : "growing"} development activity across ${stats.accountAge} years on GitHub.`;
}

function generateArchitectureInsight(stats: GitHubStats, level: AIReport["architectureLevel"]): string {
  const repoCount = stats.totalRepos;
  const langCount = stats.languages.length;

  if (level === "expert" || level === "advanced") {
    return `Demonstrates ${level} architecture maturity with ${repoCount} diverse repositories spanning ${langCount} languages, suggesting experience with complex system design.`;
  }
  return `Shows ${level} architecture understanding with ${repoCount} repositories. Expanding project scope and system complexity would strengthen architectural skills.`;
}

function generateCollaborationInsight(user: GitHubUser, stats: GitHubStats): string {
  if (stats.totalStars > 100 && user.followers > 50) {
    return `Strong community presence with ${stats.totalStars.toLocaleString()} stars and ${user.followers} followers, indicating impactful open source contributions.`;
  }
  if (stats.totalStars > 10 || stats.totalForks > 5) {
    return `Growing community engagement with ${stats.totalStars} stars and ${stats.totalForks} forks across projects.`;
  }
  return `Early-stage community presence. Increasing open source contributions and engagement would strengthen collaboration signals.`;
}

function generateConsistencyInsight(stats: GitHubStats): string {
  if (stats.recentActivity.length >= 7) {
    return `Excellent consistency with ${stats.recentActivity.length} active repositories in the last 30 days, demonstrating sustained engineering output.`;
  }
  if (stats.recentActivity.length >= 3) {
    return `Good consistency with ${stats.recentActivity.length} recently active repositories, showing regular development habits.`;
  }
  return `Moderate activity with ${stats.recentActivity.length} recently active repos. More frequent contributions would demonstrate stronger consistency.`;
}

// --- Utilities ---

function clampScore(value: number): number {
  return Math.max(1, Math.min(10, Math.round(value)));
}

function formatSkillName(key: string): string {
  const map: Record<string, string> = {
    backend: "Backend",
    frontend: "Frontend",
    architecture: "Architecture",
    cleanCode: "Clean Code",
    collaboration: "Collaboration",
    openSource: "Open Source",
    consistency: "Consistency",
    devops: "DevOps",
    problemSolving: "Problem Solving",
  };
  return map[key] || key;
}

function hasComplexitySignals(descriptions: string, topics: string[]): boolean {
  const complexityKeywords = [
    "distributed",
    "microservice",
    "scalable",
    "real-time",
    "streaming",
    "concurrent",
    "async",
    "event-driven",
    "pipeline",
    "orchestrat",
    "kubernetes",
    "infrastructure",
    "platform",
    "framework",
    "engine",
    "compiler",
    "runtime",
    "database",
    "cache",
    "queue",
  ];
  return complexityKeywords.some((kw) => descriptions.includes(kw) || topics.some((t) => t.includes(kw)));
}
