"use client";

import { ActivitySummary } from "@/components/dashboard/activity-summary";
import { AISection } from "@/components/dashboard/ai-section";
import { InsightsPanel } from "@/components/dashboard/insights-panel";
import { LanguageChart } from "@/components/dashboard/language-chart";
import { ProfileCard } from "@/components/dashboard/profile-card";
import { RepoList } from "@/components/dashboard/repo-list";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { DeveloperInsight, GitHubRepo, GitHubStats, GitHubUser } from "@/types/github";

interface DashboardContentProps {
  user: GitHubUser;
  stats: GitHubStats;
  repos: GitHubRepo[];
  insights: DeveloperInsight[];
}

export function DashboardContent({ user, stats, repos, insights }: DashboardContentProps) {
  return (
    <div className="space-y-6">
      <ProfileCard user={user} stats={stats} />
      <StatsCards stats={stats} user={user} />

      {/* AI Analysis Section */}
      <AISection user={user} stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <LanguageChart languages={stats.languages} />
          <InsightsPanel insights={insights} />
        </div>
        <div className="lg:col-span-2 space-y-6">
          <RepoList repos={repos} />
          <ActivitySummary recentActivity={stats.recentActivity} />
        </div>
      </div>
    </div>
  );
}
