export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  email: string | null;
  bio: string | null;
  twitter_username: string | null;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  language: string | null;
  stargazers_count: number;
  watchers_count: number;
  forks_count: number;
  open_issues_count: number;
  topics: string[];
  created_at: string;
  updated_at: string;
  pushed_at: string;
  size: number;
  default_branch: string;
  visibility?: string;
  archived?: boolean;
}

export interface GitHubLanguages {
  [language: string]: number;
}

export interface LanguageStat {
  name: string;
  percentage: number;
  bytes: number;
  color: string;
}

export interface GitHubStats {
  totalStars: number;
  totalForks: number;
  totalRepos: number;
  totalOpenIssues: number;
  languages: LanguageStat[];
  topRepos: GitHubRepo[];
  recentActivity: GitHubRepo[];
  mostStarredRepo: GitHubRepo | null;
  primaryLanguage: string | null;
  accountAge: number;
  avgStarsPerRepo: number;
  activeReposCount: number;
}

export interface DeveloperInsight {
  id: string;
  title: string;
  description: string;
  category: "strength" | "activity" | "growth" | "diversity";
  metric?: string;
}

export interface DeveloperProfile {
  user: GitHubUser;
  stats: GitHubStats;
  repos: GitHubRepo[];
  insights: DeveloperInsight[];
}
