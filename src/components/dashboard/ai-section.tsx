"use client";

import { AIAnalyzeButton, AILoading } from "@/components/dashboard/ai-loading";
import { AISummary } from "@/components/dashboard/ai-summary";
import { DeveloperStrengths } from "@/components/dashboard/developer-strengths";
import { RecommendationPanel } from "@/components/dashboard/recommendation-panel";
import { SkillScores } from "@/components/dashboard/skill-scores";
import { UpgradeModal } from "@/components/dashboard/upgrade-modal";
import { GradientButton } from "@/components/shared/gradient-button";
import { canRunAnalysis, getSubscriptionFromStorage, saveSubscriptionToStorage } from "@/lib/permissions";
import { AIAnalysisState, AIReport } from "@/types/ai-report";
import { GitHubStats, GitHubUser } from "@/types/github";
import { motion } from "framer-motion";
import { AlertTriangle, Brain, Clock } from "lucide-react";
import { useEffect, useState } from "react";

const STORAGE_KEY = "devproof_ai_report";

interface StoredReport {
  report: AIReport;
  analyzedAt: string;
}

interface AISectionProps {
  user: GitHubUser;
  stats: GitHubStats;
}

export function AISection({ user, stats }: AISectionProps) {
  const [state, setState] = useState<AIAnalysisState>({
    status: "idle",
    report: null,
    error: null,
    stage: "",
  });
  const [analyzedAt, setAnalyzedAt] = useState<string | null>(null);
  const [showUpgrade, setShowUpgrade] = useState(false);

  // Load cached report on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: StoredReport = JSON.parse(stored);
        setState({
          status: "success",
          report: parsed.report,
          error: null,
          stage: "",
        });
        setAnalyzedAt(parsed.analyzedAt);
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  const runAnalysis = async () => {
    // Check usage limits
    const sub = getSubscriptionFromStorage();
    if (!canRunAnalysis(sub)) {
      setShowUpgrade(true);
      return;
    }

    setState({
      status: "loading",
      report: null,
      error: null,
      stage: "Analyzing repositories…",
    });

    const stages = [
      "Analyzing repositories…",
      "Evaluating code patterns…",
      "Generating engineering insights…",
      "Scoring skill dimensions…",
      "Finalizing report…",
    ];
    let stageIdx = 0;

    const stageTimer = setInterval(() => {
      stageIdx = Math.min(stageIdx + 1, stages.length - 1);
      setState((prev) => ({ ...prev, stage: stages[stageIdx] }));
    }, 3000);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user, stats }),
      });
      clearInterval(stageTimer);

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Analysis failed");
      }

      const data = await response.json();
      const report = data.report as AIReport;
      const timestamp = data.analyzedAt as string;

      // Cache locally
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ report, analyzedAt: timestamp }));

      // Increment usage
      const currentSub = getSubscriptionFromStorage();
      saveSubscriptionToStorage({
        ...currentSub,
        analysesUsedThisMonth: currentSub.analysesUsedThisMonth + 1,
      });

      setState({ status: "success", report, error: null, stage: "" });
      setAnalyzedAt(timestamp);
    } catch (error) {
      clearInterval(stageTimer);
      setState({
        status: "error",
        report: null,
        error: error instanceof Error ? error.message : "Analysis failed",
        stage: "",
      });
    }
  };

  if (state.status === "idle") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-dashed border-[#4F8CFF]/30 bg-[#4F8CFF]/[0.02] p-6"
      >
        <div className="text-center mb-5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4F8CFF]/20 to-[#8B5CF6]/20 flex items-center justify-center mx-auto mb-3">
            <Brain className="w-6 h-6 text-[#4F8CFF]" />
          </div>
          <h3 className="text-base font-semibold text-white">AI Developer Intelligence</h3>
          <p className="text-xs text-[#A1A1AA] mt-1.5 max-w-sm mx-auto">
            Generate a comprehensive AI analysis of your engineering profile based on your GitHub activity,
            repositories, and contributions.
          </p>
        </div>
        <AIAnalyzeButton onClick={runAnalysis} isLoading={false} />
      </motion.div>
    );
  }

  if (state.status === "loading") {
    return <AILoading stage={state.stage} />;
  }

  if (state.status === "error") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-red-500/20 bg-red-500/[0.03] p-6 text-center"
      >
        <AlertTriangle className="w-8 h-8 text-red-400 mx-auto mb-3" />
        <h3 className="text-sm font-semibold text-white mb-1">Analysis Failed</h3>
        <p className="text-xs text-[#A1A1AA] mb-4">{state.error}</p>
        <GradientButton variant="primary" size="sm" onClick={runAnalysis}>
          Try Again
        </GradientButton>
      </motion.div>
    );
  }

  if (state.status === "success" && state.report) {
    return <AIReportView report={state.report} analyzedAt={analyzedAt} onRerun={runAnalysis} />;
  }

  return <UpgradeModal isOpen={showUpgrade} onClose={() => setShowUpgrade(false)} feature="AI Analysis" />;
}

function AIReportView({
  report,
  analyzedAt,
  onRerun,
}: {
  report: AIReport;
  analyzedAt: string | null;
  onRerun: () => void;
}) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Header with timestamp */}
      {analyzedAt && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
            <Clock className="w-3.5 h-3.5" />
            Last analyzed: {new Date(analyzedAt).toLocaleString()}
          </div>
          <GradientButton
            variant="secondary"
            size="sm"
            onClick={onRerun}
            className="gap-2 flex justify-center items-center"
          >
            <Brain className="w-3.5 h-3.5" />
            Re-analyze
          </GradientButton>
        </div>
      )}

      <AISummary report={report} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkillScores scores={report.skillScores} />
        <DeveloperStrengths strengths={report.strengths} areasForGrowth={report.areasForGrowth} />
      </div>

      <RecommendationPanel roles={report.recommendedRoles} topTechnologies={report.topTechnologies} />

      {/* Collaboration & Consistency */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-white/8 bg-[#121826]/80 p-5">
          <p className="text-xs font-medium text-[#A1A1AA] mb-2 uppercase tracking-wider">Collaboration</p>
          <p className="text-sm text-white leading-relaxed">{report.collaborationInsight}</p>
        </div>
        <div className="rounded-2xl border border-white/8 bg-[#121826]/80 p-5">
          <p className="text-xs font-medium text-[#A1A1AA] mb-2 uppercase tracking-wider">Consistency</p>
          <p className="text-sm text-white leading-relaxed">{report.consistencyAnalysis}</p>
        </div>
      </div>
    </motion.div>
  );
}
