"use client";

import { GradientButton } from "@/components/shared/gradient-button";
import { GitHubIcon } from "@/components/shared/icons";
import { motion } from "framer-motion";
import { ExternalLink, LogOut, RefreshCw, Shield, User } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

export default function SettingsPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return null;
  }

  if (!session) {
    return null; // Layout handles redirect
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-xl font-bold text-white mb-1">Settings</h1>
        <p className="text-sm text-[#A1A1AA]">Manage your account and preferences.</p>
      </motion.div>

      {/* Profile Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <User className="w-4 h-4 text-[#4F8CFF]" />
          <h2 className="text-sm font-semibold text-white">Profile</h2>
        </div>

        <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
          {session.user?.image && (
            <img src={session.user.image} alt={session.user.name || "User"} className="w-12 h-12 rounded-xl" />
          )}
          <div className="flex-1">
            <p className="text-sm font-medium text-white">{session.user?.name || "Developer"}</p>
            <p className="text-xs text-[#A1A1AA]">{session.user?.email}</p>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-xs text-[#A1A1AA] mb-2">Public Profile URL</p>
          <div className="flex items-center gap-2">
            <div className="flex-1 px-3 py-2 rounded-lg bg-white/[0.04] border border-white/8 text-xs text-[#A1A1AA] font-mono truncate">
              devproof-ai.mayyur.com/u/{session.user?.username || "username"}
            </div>
            <a
              href={`/u/${session.user?.username || "username"}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/[0.04] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* GitHub Connection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <GitHubIcon className="w-4 h-4 text-white" />
          <h2 className="text-sm font-semibold text-white">GitHub Connection</h2>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#10b981]/10 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-[#10b981]" />
            </div>
            <div>
              <p className="text-xs font-medium text-white">Connected</p>
              <p className="text-[10px] text-[#A1A1AA]">Read-only access to profile and repositories</p>
            </div>
          </div>
          <GradientButton
            variant="secondary"
            size="sm"
            className="gap-2 flex justify-center items-center"
            onClick={() => signOut({ callbackUrl: "/login" })}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reconnect
          </GradientButton>
        </div>
      </motion.div>

      {/* Privacy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-4 h-4 text-[#8B5CF6]" />
          <h2 className="text-sm font-semibold text-white">Privacy</h2>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            <div>
              <p className="text-xs font-medium text-white">Public Profile</p>
              <p className="text-[10px] text-[#A1A1AA]">Allow others to view your developer profile</p>
            </div>
            <div className="w-9 h-5 rounded-full bg-[#4F8CFF] flex items-center justify-end px-0.5">
              <div className="w-4 h-4 rounded-full bg-white" />
            </div>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            <div>
              <p className="text-xs font-medium text-white">Show AI Scores</p>
              <p className="text-[10px] text-[#A1A1AA]">Display AI analysis on your public profile</p>
            </div>
            <div className="w-9 h-5 rounded-full bg-[#4F8CFF] flex items-center justify-end px-0.5">
              <div className="w-4 h-4 rounded-full bg-white" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Danger Zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl border border-red-500/20 bg-red-500/[0.02] p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <LogOut className="w-4 h-4 text-red-400" />
          <h2 className="text-sm font-semibold text-white">Account</h2>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-white">Sign Out</p>
            <p className="text-[10px] text-[#A1A1AA]">Sign out of your DevProof AI account</p>
          </div>
          <GradientButton
            variant="secondary"
            size="sm"
            className="gap-2 border-red-500/20 hover:border-red-500/40 flex items-center"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </GradientButton>
        </div>
      </motion.div>
    </div>
  );
}
