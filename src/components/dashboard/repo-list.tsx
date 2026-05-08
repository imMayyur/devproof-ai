"use client";

import { getLanguageColor } from "@/lib/github";
import { GitHubRepo } from "@/types/github";
import { motion } from "framer-motion";
import { Circle, Clock, ExternalLink, GitFork, Star } from "lucide-react";

interface RepoListProps {
  repos: GitHubRepo[];
  title?: string;
}

export function RepoList({ repos, title = "Top Repositories" }: RepoListProps) {
  if (repos.length === 0) {
    return (
      <div className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6">
        <h3 className="text-sm font-semibold text-white mb-4">{title}</h3>
        <p className="text-xs text-[#A1A1AA]">No repositories found.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-white">{title}</h3>
        <span className="text-xs text-[#A1A1AA]">{repos.length} repositories</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {repos.map((repo, i) => (
          <RepoCard key={repo.id} repo={repo} index={i} />
        ))}
      </div>
    </div>
  );
}

function RepoCard({ repo, index }: { repo: GitHubRepo; index: number }) {
  const updatedAt = new Date(repo.pushed_at);
  const now = new Date();
  const daysAgo = Math.floor((now.getTime() - updatedAt.getTime()) / (1000 * 60 * 60 * 24));
  const timeAgo =
    daysAgo === 0
      ? "Today"
      : daysAgo === 1
        ? "Yesterday"
        : daysAgo < 30
          ? `${daysAgo}d ago`
          : daysAgo < 365
            ? `${Math.floor(daysAgo / 30)}mo ago`
            : `${Math.floor(daysAgo / 365)}y ago`;

  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      whileHover={{ y: -2 }}
      className="block rounded-2xl border border-white/8 bg-[#121826]/80 p-5 hover:border-white/12 transition-all duration-300 group"
    >
      <div className="flex items-start justify-between mb-2">
        <h4 className="text-sm font-semibold text-white group-hover:text-[#4F8CFF] transition-colors truncate">
          {repo.name}
        </h4>
        <ExternalLink className="w-3.5 h-3.5 text-[#A1A1AA] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-2" />
      </div>

      {repo.description && <p className="text-xs text-[#A1A1AA] line-clamp-2 mb-3">{repo.description}</p>}

      {repo.topics && repo.topics.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {repo.topics.slice(0, 3).map((topic) => (
            <span
              key={topic}
              className="px-2 py-0.5 rounded-md bg-[#4F8CFF]/5 text-[10px] text-[#4F8CFF]/80 border border-[#4F8CFF]/10"
            >
              {topic}
            </span>
          ))}
          {repo.topics.length > 3 && (
            <span className="px-2 py-0.5 rounded-md text-[10px] text-[#A1A1AA]">+{repo.topics.length - 3}</span>
          )}
        </div>
      )}

      <div className="flex items-center gap-4 text-xs text-[#A1A1AA]">
        {repo.language && (
          <span className="flex items-center gap-1">
            <Circle className="w-2.5 h-2.5" fill={getLanguageColor(repo.language)} stroke="none" />
            {repo.language}
          </span>
        )}
        {repo.stargazers_count > 0 && (
          <span className="flex items-center gap-1">
            <Star className="w-3 h-3" />
            {repo.stargazers_count.toLocaleString()}
          </span>
        )}
        {repo.forks_count > 0 && (
          <span className="flex items-center gap-1">
            <GitFork className="w-3 h-3" />
            {repo.forks_count}
          </span>
        )}
        <span className="flex items-center gap-1 ml-auto">
          <Clock className="w-3 h-3" />
          {timeAgo}
        </span>
      </div>
    </motion.a>
  );
}
