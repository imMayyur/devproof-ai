"use client";

import { GradientButton } from "@/components/shared/gradient-button";
import { AlertTriangle, LogIn, RefreshCw } from "lucide-react";

export function DashboardError() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
      <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center mb-5">
        <AlertTriangle className="w-8 h-8 text-red-400" />
      </div>
      <h2 className="text-xl font-bold text-white mb-2">Failed to load your data</h2>
      <p className="text-sm text-[#A1A1AA] max-w-md mb-6 leading-relaxed">
        We couldn&apos;t fetch your GitHub data. This could be due to a rate limit, an expired token, or a temporary
        GitHub API issue.
      </p>
      <div className="flex gap-3">
        <GradientButton variant="primary" size="md" onClick={() => window.location.reload()} className="gap-2">
          <RefreshCw className="w-4 h-4" />
          Try Again
        </GradientButton>
        <GradientButton
          variant="secondary"
          size="md"
          onClick={() => (window.location.href = "/api/auth/signin")}
          className="gap-2"
        >
          <LogIn className="w-4 h-4" />
          Re-authenticate
        </GradientButton>
      </div>
      <p className="text-[10px] text-[#A1A1AA]/60 mt-8 max-w-sm">
        If this persists, try signing out and back in. GitHub rate limits reset every hour.
      </p>
    </div>
  );
}
