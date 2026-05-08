import { DeveloperInsight, DeveloperProfile, GitHubRepo, GitHubStats, GitHubUser, LanguageStat } from "@/types/github";

const GITHUB_API = "https://api.github.com";

const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Rust: "#dea584",
  Go: "#00ADD8",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  Shell: "#89e051",
  HTML: "#e34c26",
  CSS: "#563d7c",
  SCSS: "#c6538c",
  Scala: "#c22d40",
  Elixir: "#6e4a7e",
  Haskell: "#5e5086",
  Lua: "#000080",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  Zig: "#ec915c",
  Nix: "#7e7eff",
  OCaml: "#3be133",
  Clojure: "#db5855",
  Erlang: "#B83998",
  R: "#198CE7",
  Julia: "#a270ba",
  Dockerfile: "#384d54",
  Makefile: "#427819",
  HCL: "#844FBA",
};

export function getLanguageColor(language: string): string {
  return languageColors[language] || "#A1A1AA";
}

class GitHubAPIError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "GitHubAPIError";
    this.status = status;
  }
}

async function githubFetch<T>(endpoint: string, accessToken: string, params?: Record<string, string>): Promise<T> {
  const url = new URL(`${GITHUB_API}${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });
  }

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/vnd.github.v3+json",
    },
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new GitHubAPIError("GitHub token expired or invalid", 401);
    }
    if (response.status === 403) {
      throw new GitHubAPIError("GitHub API rate limit exceeded", 403);
    }
    throw new GitHubAPIError(`GitHub API error: ${response.status} ${response.statusText}`, response.status);
  }

  return response.json() as Promise<T>;
}

export async function getGitHubProfile(accessToken: string): Promise<GitHubUser> {
  return githubFetch<GitHubUser>("/user", accessToken);
}

export async function getGitHubRepos(accessToken: string, page = 1, perPage = 100): Promise<GitHubRepo[]> {
  return githubFetch<GitHubRepo[]>("/user/repos", accessToken, {
    sort: "pushed",
    direction: "desc",
    per_page: perPage.toString(),
    page: page.toString(),
    type: "owner",
  });
}

export async function getRepoLanguages(
  accessToken: string,
  owner: string,
  repo: string,
): Promise<Record<string, number>> {
  return githubFetch<Record<string, number>>(`/repos/${owner}/${repo}/languages`, accessToken);
}

export async function getTopLanguages(accessToken: string, repos: GitHubRepo[]): Promise<LanguageStat[]> {
  const languageBytes: Record<string, number> = {};

  // Fetch languages for top 15 repos by stars (non-fork)
  const targetRepos = repos
    .filter((r) => !r.fork && !r.archived)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 15);

  const results = await Promise.allSettled(
    targetRepos.map(async (repo) => {
      const owner = repo.full_name.split("/")[0];
      return getRepoLanguages(accessToken, owner, repo.name);
    }),
  );

  results.forEach((result) => {
    if (result.status === "fulfilled") {
      Object.entries(result.value).forEach(([lang, bytes]) => {
        languageBytes[lang] = (languageBytes[lang] || 0) + bytes;
      });
    }
  });

  const totalBytes = Object.values(languageBytes).reduce((sum, b) => sum + b, 0);

  if (totalBytes === 0) return [];

  return Object.entries(languageBytes)
    .map(([name, bytes]) => ({
      name,
      bytes,
      percentage: Math.round((bytes / totalBytes) * 1000) / 10,
      color: getLanguageColor(name),
    }))
    .sort((a, b) => b.bytes - a.bytes)
    .slice(0, 12);
}

function generateInsights(user: GitHubUser, stats: GitHubStats, repos: GitHubRepo[]): DeveloperInsight[] {
  const insights: DeveloperInsight[] = [];

  // Activity insight
  if (stats.recentActivity.length >= 5) {
    insights.push({
      id: "active-developer",
      title: "Highly Active Developer",
      description: `You've pushed to ${stats.recentActivity.length} repositories in the last 30 days. Consistent activity signals strong engineering habits.`,
      category: "activity",
      metric: `${stats.recentActivity.length} active repos`,
    });
  } else if (stats.recentActivity.length > 0) {
    insights.push({
      id: "recent-activity",
      title: "Recent Contributions",
      description: `You've been active in ${stats.recentActivity.length} repositories recently. Keep the momentum going.`,
      category: "activity",
      metric: `${stats.recentActivity.length} active repos`,
    });
  }

  // Stars insight
  if (stats.totalStars >= 100) {
    insights.push({
      id: "star-collector",
      title: "Community Recognition",
      description: `Your projects have earned ${stats.totalStars.toLocaleString()} stars. This demonstrates significant community impact and code quality.`,
      category: "strength",
      metric: `${stats.totalStars.toLocaleString()} stars`,
    });
  } else if (stats.totalStars >= 10) {
    insights.push({
      id: "growing-impact",
      title: "Growing Impact",
      description: `You've accumulated ${stats.totalStars} stars across your projects. Your work is gaining recognition.`,
      category: "growth",
      metric: `${stats.totalStars} stars`,
    });
  }

  // Language diversity
  if (stats.languages.length >= 5) {
    insights.push({
      id: "polyglot",
      title: "Polyglot Developer",
      description: `You work across ${stats.languages.length} languages. Multi-language proficiency indicates strong adaptability and broad engineering knowledge.`,
      category: "diversity",
      metric: `${stats.languages.length} languages`,
    });
  }

  // Primary language mastery
  if (stats.primaryLanguage && stats.languages.length > 0) {
    const primary = stats.languages[0];
    if (primary.percentage >= 40) {
      insights.push({
        id: "language-mastery",
        title: `${primary.name} Specialist`,
        description: `${primary.name} accounts for ${primary.percentage}% of your codebase. Deep specialization in a primary language shows focused expertise.`,
        category: "strength",
        metric: `${primary.percentage}% ${primary.name}`,
      });
    }
  }

  // Collaboration signal
  if (user.followers >= 50) {
    insights.push({
      id: "community-leader",
      title: "Community Presence",
      description: `With ${user.followers.toLocaleString()} followers, you have a notable presence in the developer community.`,
      category: "strength",
      metric: `${user.followers.toLocaleString()} followers`,
    });
  }

  // Account maturity
  if (stats.accountAge >= 5) {
    insights.push({
      id: "veteran",
      title: "Experienced Developer",
      description: `${stats.accountAge} years on GitHub with ${stats.totalRepos} repositories demonstrates long-term commitment to software development.`,
      category: "growth",
      metric: `${stats.accountAge} years`,
    });
  }

  // Most starred repo
  if (stats.mostStarredRepo && stats.mostStarredRepo.stargazers_count >= 10) {
    insights.push({
      id: "top-project",
      title: "Standout Project",
      description: `"${stats.mostStarredRepo.name}" has ${stats.mostStarredRepo.stargazers_count.toLocaleString()} stars — your most impactful open source contribution.`,
      category: "strength",
      metric: `${stats.mostStarredRepo.stargazers_count.toLocaleString()} stars`,
    });
  }

  return insights.slice(0, 6);
}

export async function getGitHubStats(accessToken: string): Promise<GitHubStats> {
  const repos = await getGitHubRepos(accessToken);

  const ownRepos = repos.filter((r) => !r.fork);
  const activeRepos = ownRepos.filter((r) => !r.archived);

  const totalStars = ownRepos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const totalForks = ownRepos.reduce((sum, r) => sum + r.forks_count, 0);
  const totalOpenIssues = ownRepos.reduce((sum, r) => sum + r.open_issues_count, 0);

  const languages = await getTopLanguages(accessToken, ownRepos);

  const topReposByStars = [...ownRepos].sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6);

  const mostStarredRepo = topReposByStars[0] || null;
  const primaryLanguage = languages.length > 0 ? languages[0].name : null;

  // Recent activity (repos pushed to in last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const recentActivity = ownRepos.filter((r) => new Date(r.pushed_at) > thirtyDaysAgo).slice(0, 10);

  // Account age in years (calculated from oldest repo as proxy — user.created_at set in getDeveloperProfile)
  const oldestRepo = [...ownRepos].sort(
    (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
  )[0];
  const accountAge = oldestRepo
    ? Math.floor((Date.now() - new Date(oldestRepo.created_at).getTime()) / (365.25 * 24 * 60 * 60 * 1000))
    : 0;

  const avgStarsPerRepo = ownRepos.length > 0 ? Math.round(totalStars / ownRepos.length) : 0;

  return {
    totalStars,
    totalForks,
    totalRepos: ownRepos.length,
    totalOpenIssues,
    languages,
    topRepos: topReposByStars,
    recentActivity,
    mostStarredRepo,
    primaryLanguage,
    accountAge,
    avgStarsPerRepo,
    activeReposCount: activeRepos.length,
  };
}

export async function getDeveloperProfile(accessToken: string): Promise<DeveloperProfile> {
  const [user, stats] = await Promise.all([getGitHubProfile(accessToken), getGitHubStats(accessToken)]);

  // Override account age with actual user creation date
  stats.accountAge = Math.floor((Date.now() - new Date(user.created_at).getTime()) / (365.25 * 24 * 60 * 60 * 1000));

  const insights = generateInsights(user, stats, stats.topRepos);

  return {
    user,
    stats,
    repos: stats.topRepos,
    insights,
  };
}
