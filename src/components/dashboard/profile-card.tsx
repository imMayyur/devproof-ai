"use client";

import { GitHubStats, GitHubUser } from "@/types/github";
import { motion } from "framer-motion";
import { Building2, Calendar, ExternalLink, Globe, MapPin } from "lucide-react";

interface ProfileCardProps {
  user: GitHubUser;
  stats: GitHubStats;
}

export function ProfileCard({ user, stats }: ProfileCardProps) {
  const joinYear = new Date(user.created_at).getFullYear();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-white/8 bg-gradient-to-r from-[#4F8CFF]/5 to-[#8B5CF6]/5 p-6"
    >
      <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
        <img
          src={user.avatar_url}
          alt={user.name || user.login}
          className="w-20 h-20 rounded-2xl ring-2 ring-white/10"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-xl font-bold text-white">{user.name || user.login}</h1>
            <span className="text-sm text-[#A1A1AA]">@{user.login}</span>
            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A1A1AA] hover:text-[#4F8CFF] transition-colors"
              aria-label="View GitHub profile"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          {user.bio && <p className="text-sm text-[#A1A1AA] mt-1.5 max-w-xl">{user.bio}</p>}
          <div className="flex items-center gap-4 mt-3 flex-wrap text-xs text-[#A1A1AA]">
            {user.company && (
              <span className="flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" />
                {user.company}
              </span>
            )}
            {user.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {user.location}
              </span>
            )}
            {user.blog && (
              <a
                href={user.blog.startsWith("http") ? user.blog : `https://${user.blog}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[#4F8CFF] transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                {user.blog.replace(/^https?:\/\//, "")}
              </a>
            )}
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              Joined {joinYear}
            </span>
          </div>
        </div>

        {/* Quick stats */}
        <div className="flex items-center gap-5 text-center mt-4 md:mt-0">
          <QuickStat value={stats.totalStars} label="Stars" />
          <QuickStat value={stats.totalRepos} label="Repos" />
          <QuickStat value={user.followers} label="Followers" />
          <QuickStat value={user.following} label="Following" />
        </div>
      </div>
    </motion.div>
  );
}

function QuickStat({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <p className="text-xl font-bold text-white">{value.toLocaleString()}</p>
      <p className="text-[11px] text-[#A1A1AA]">{label}</p>
    </div>
  );
}
