"use client";

import { GitHubStats, GitHubUser } from "@/types/github";
import { motion } from "framer-motion";
import { Code2, GitFork, Star, TrendingUp, Users, Zap } from "lucide-react";

interface StatsCardsProps {
  stats: GitHubStats;
  user: GitHubUser;
}

export function StatsCards({ stats, user }: StatsCardsProps) {
  const cards = [
    {
      icon: Code2,
      label: "Repositories",
      value: stats.totalRepos,
      color: "#4F8CFF",
      subtitle: `${stats.activeReposCount} active`,
    },
    {
      icon: Star,
      label: "Total Stars",
      value: stats.totalStars,
      color: "#f59e0b",
      subtitle: `~${stats.avgStarsPerRepo} per repo`,
    },
    {
      icon: GitFork,
      label: "Total Forks",
      value: stats.totalForks,
      color: "#8B5CF6",
      subtitle: "Community impact",
    },
    {
      icon: Users,
      label: "Followers",
      value: user.followers,
      color: "#10b981",
      subtitle: `${user.following} following`,
    },
    {
      icon: TrendingUp,
      label: "Active (30d)",
      value: stats.recentActivity.length,
      color: "#06b6d4",
      subtitle: "Repos with pushes",
    },
    {
      icon: Zap,
      label: "Account Age",
      value: stats.accountAge,
      color: "#ec4899",
      subtitle: "Years on GitHub",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
          className="rounded-2xl border border-white/8 bg-[#121826]/80 p-4 hover:border-white/12 transition-colors"
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
            style={{ backgroundColor: `${card.color}15` }}
          >
            <card.icon className="w-4 h-4" style={{ color: card.color }} />
          </div>
          <p className="text-xl font-bold text-white">{card.value.toLocaleString()}</p>
          <p className="text-xs text-[#A1A1AA] mt-0.5">{card.label}</p>
          <p className="text-[10px] text-[#A1A1AA]/60 mt-1">{card.subtitle}</p>
        </motion.div>
      ))}
    </div>
  );
}
