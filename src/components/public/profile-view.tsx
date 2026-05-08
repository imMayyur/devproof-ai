"use client";

import { GlowBackground } from "@/components/shared/glow-background";
import { GradientButton } from "@/components/shared/gradient-button";
import { getLanguageColor } from "@/lib/github";
import { AIReport } from "@/types/ai-report";
import { GitHubRepo, GitHubUser, LanguageStat } from "@/types/github";
import { motion } from "framer-motion";
import {
  Brain,
  Building2,
  Calendar,
  Check,
  Circle,
  Clock,
  Code2,
  Copy,
  ExternalLink,
  GitFork,
  MapPin,
  Share2,
  Shield,
  Star,
  Users,
} from "lucide-react";
import { useState } from "react";

interface PublicProfileViewProps {
  user: GitHubUser;
  repos: GitHubRepo[];
  languages: LanguageStat[];
  totalStars: number;
  totalForks: number;
  aiReport: AIReport | null;
  lastAnalyzed: string | null;
}

export function PublicProfileView({
  user,
  repos,
  languages,
  totalStars,
  totalForks,
  aiReport,
  lastAnalyzed,
}: PublicProfileViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const joinYear = new Date(user.created_at).getFullYear();

  return (
    <main className="relative min-h-screen">
      <GlowBackground variant="hero" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 py-12">
        {/* Hero Profile */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="relative inline-block mb-5">
            <img
              src={user.avatar_url}
              alt={user.name || user.login}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl border-2 border-white/10"
            />
            {aiReport && (
              <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-[#10b981] flex items-center justify-center border-4 border-[#0B1020]">
                <Shield className="w-3.5 h-3.5 text-white" />
              </div>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">{user.name || user.login}</h1>
          <p className="text-[#A1A1AA] mt-1">@{user.login}</p>

          {aiReport && (
            <div className="flex items-center justify-center gap-2 mt-3 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-[#10b981]/10 text-[#10b981] text-xs font-medium border border-[#10b981]/20 flex items-center gap-1.5">
                <Shield className="w-3 h-3" />
                AI Verified
              </span>
              <span className="px-3 py-1 rounded-full bg-[#4F8CFF]/10 text-[#4F8CFF] text-xs font-medium border border-[#4F8CFF]/20">
                {aiReport.seniority}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#8B5CF6]/10 text-[#8B5CF6] text-xs font-medium border border-[#8B5CF6]/20">
                {aiReport.specialization}
              </span>
            </div>
          )}

          {user.bio && <p className="text-sm text-[#A1A1AA] mt-4 max-w-lg mx-auto">{user.bio}</p>}

          <div className="flex items-center justify-center gap-3 sm:gap-4 mt-4 text-xs text-[#A1A1AA] flex-wrap">
            {user.company && (
              <span className="flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" />
                {user.company}
              </span>
            )}
            {user.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {user.location}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              Joined {joinYear}
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
            <GradientButton variant="secondary" size="sm" className="gap-2 flex items-center" onClick={handleCopyLink}>
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Copied!" : "Copy Link"}
            </GradientButton>
            <a
              href={`/api/share-card?name=${encodeURIComponent(user.name || user.login)}&username=${encodeURIComponent(user.login)}&avatar=${encodeURIComponent(user.avatar_url)}${aiReport ? `&seniority=${encodeURIComponent(aiReport.seniority)}&specialization=${encodeURIComponent(aiReport.specialization)}` : ""}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GradientButton variant="secondary" size="sm" className="gap-2 flex items-center">
                <Share2 className="w-3.5 h-3.5" />
                AI Card
              </GradientButton>
            </a>
            <a href={user.html_url} target="_blank" rel="noopener noreferrer">
              <GradientButton variant="secondary" size="sm" className="gap-2 flex items-center">
                <ExternalLink className="w-3.5 h-3.5" />
                GitHub
              </GradientButton>
            </a>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6"
        >
          {[
            { label: "Stars", value: totalStars, icon: Star },
            { label: "Followers", value: user.followers, icon: Users },
            { label: "Repositories", value: user.public_repos, icon: Code2 },
            { label: "Forks", value: totalForks, icon: GitFork },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/8 bg-[#121826]/80 p-4 text-center">
              <stat.icon className="w-4 h-4 text-[#A1A1AA] mx-auto mb-2" />
              <p className="text-xl font-bold text-white">{stat.value.toLocaleString()}</p>
              <p className="text-xs text-[#A1A1AA] mt-0.5">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* AI Summary (if available) */}
        {aiReport && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-2xl border border-[#4F8CFF]/20 bg-gradient-to-br from-[#4F8CFF]/5 via-[#121826]/80 to-[#8B5CF6]/5 p-6 mb-6"
          >
            <div className="flex items-center gap-2 mb-3">
              <Brain className="w-4 h-4 text-[#4F8CFF]" />
              <h2 className="text-sm font-semibold text-white">AI Analysis</h2>
              {lastAnalyzed && (
                <span className="ml-auto flex items-center gap-1 text-[10px] text-[#A1A1AA]">
                  <Clock className="w-3 h-3" />
                  {new Date(lastAnalyzed).toLocaleDateString()}
                </span>
              )}
            </div>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">{aiReport.summary}</p>

            {/* Skill scores preview */}
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-4">
              {Object.entries(aiReport.skillScores)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 5)
                .map(([key, value]) => (
                  <div key={key} className="text-center p-2 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                    <p className="text-lg font-bold text-[#4F8CFF]">{value}</p>
                    <p className="text-[9px] text-[#A1A1AA] capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</p>
                  </div>
                ))}
            </div>
          </motion.div>
        )}

        {/* Tech Stack */}
        {languages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6 mb-6"
          >
            <h2 className="text-sm font-semibold text-white mb-4">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <span
                  key={lang.name}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border"
                  style={{
                    color: lang.color,
                    backgroundColor: `${lang.color}10`,
                    borderColor: `${lang.color}25`,
                  }}
                >
                  <Circle className="w-2 h-2" fill={lang.color} stroke="none" />
                  {lang.name}
                  <span className="text-[#A1A1AA] ml-1">{lang.percentage}%</span>
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Top Repositories */}
        {repos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6"
          >
            <h2 className="text-sm font-semibold text-white mb-4">Top Repositories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {repos.slice(0, 6).map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/8 transition-colors"
                >
                  <h4 className="text-sm font-medium text-white mb-1 truncate">{repo.name}</h4>
                  {repo.description && <p className="text-xs text-[#A1A1AA] line-clamp-2 mb-2">{repo.description}</p>}
                  <div className="flex items-center gap-3 text-xs text-[#A1A1AA]">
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
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </main>
  );
}
