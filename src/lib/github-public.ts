import { getLanguageColor } from "@/lib/github";
import { GitHubRepo, GitHubUser, LanguageStat } from "@/types/github";

const GITHUB_API = "https://api.github.com";

async function publicFetch<T>(endpoint: string): Promise<T | null> {
  const response = await fetch(`${GITHUB_API}${endpoint}`, {
    headers: { Accept: "application/vnd.github.v3+json" },
    next: { revalidate: 600 }, // Cache 10 minutes
  });

  if (!response.ok) return null;
  return response.json() as Promise<T>;
}

export async function getPublicProfile(username: string): Promise<GitHubUser | null> {
  return publicFetch<GitHubUser>(`/users/${username}`);
}

export async function getPublicRepos(username: string): Promise<GitHubRepo[]> {
  const repos = await publicFetch<GitHubRepo[]>(
    `/users/${username}/repos?sort=stars&direction=desc&per_page=30&type=owner`,
  );
  return repos || [];
}

export async function getPublicLanguages(username: string, repos: GitHubRepo[]): Promise<LanguageStat[]> {
  const languageBytes: Record<string, number> = {};

  const topRepos = repos.filter((r) => !r.fork).slice(0, 10);

  const results = await Promise.allSettled(
    topRepos.map((repo) => publicFetch<Record<string, number>>(`/repos/${username}/${repo.name}/languages`)),
  );

  results.forEach((result) => {
    if (result.status === "fulfilled" && result.value) {
      Object.entries(result.value).forEach(([lang, bytes]) => {
        languageBytes[lang] = (languageBytes[lang] || 0) + bytes;
      });
    }
  });

  const totalBytes = Object.values(languageBytes).reduce((s, b) => s + b, 0);
  if (totalBytes === 0) return [];

  return Object.entries(languageBytes)
    .map(([name, bytes]) => ({
      name,
      bytes,
      percentage: Math.round((bytes / totalBytes) * 1000) / 10,
      color: getLanguageColor(name),
    }))
    .sort((a, b) => b.bytes - a.bytes)
    .slice(0, 10);
}

export interface PublicProfileData {
  user: GitHubUser;
  repos: GitHubRepo[];
  languages: LanguageStat[];
  totalStars: number;
  totalForks: number;
}

export async function getPublicProfileData(username: string): Promise<PublicProfileData | null> {
  const user = await getPublicProfile(username);
  if (!user) return null;

  const repos = await getPublicRepos(username);
  const ownRepos = repos.filter((r) => !r.fork);
  const languages = await getPublicLanguages(username, ownRepos);

  const totalStars = ownRepos.reduce((s, r) => s + r.stargazers_count, 0);
  const totalForks = ownRepos.reduce((s, r) => s + r.forks_count, 0);

  return { user, repos: ownRepos, languages, totalStars, totalForks };
}
