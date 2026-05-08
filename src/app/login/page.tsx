"use client";

import { GlowBackground } from "@/components/shared/glow-background";
import { GradientButton } from "@/components/shared/gradient-button";
import { GitHubIcon } from "@/components/shared/icons";
import { motion } from "framer-motion";
import { Brain, Loader2 } from "lucide-react";
import { signIn, useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (session) {
      router.push("/dashboard");
    }
  }, [session, router]);

  const handleGitHubLogin = async () => {
    setIsLoading(true);
    await signIn("github", { callbackUrl: "/dashboard" });
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center">
      {status === "loading" ? (
        <Loader2 className="w-8 h-8 text-[#4F8CFF] animate-spin" />
      ) : (
        <>
          <GlowBackground variant="hero" />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 w-full max-w-md mx-6"
          >
            <div className="rounded-2xl border border-white/[0.08] bg-[#121826]/80 backdrop-blur-xl p-8">
              {/* Logo */}
              <div className="text-center mb-8">
                <Link href="/" className="inline-flex items-center gap-2.5 mb-6">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6]">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-white tracking-tight">
                    DevProof<span className="text-[#4F8CFF]">AI</span>
                  </span>
                </Link>
                <h1 className="text-2xl font-bold text-white">Welcome back</h1>
                <p className="text-sm text-[#A1A1AA] mt-2">Sign in with GitHub to analyze your developer profile</p>
              </div>

              {/* GitHub OAuth */}
              <GradientButton
                variant="primary"
                size="lg"
                className="w-full gap-3 justify-center flex"
                onClick={handleGitHubLogin}
                disabled={isLoading}
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <GitHubIcon className="w-5 h-5" />}
                {isLoading ? "Connecting..." : "Continue with GitHub"}
              </GradientButton>

              {/* Info */}
              <div className="mt-6 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  We request read-only access to your public profile and repositories. Your code is never stored on our
                  servers.
                </p>
              </div>

              {/* Footer */}
              <p className="text-center text-xs text-[#A1A1AA] mt-6">
                By signing in, you agree to our{" "}
                <a href="#" className="text-[#4F8CFF] hover:underline">
                  Terms
                </a>{" "}
                and{" "}
                <a href="#" className="text-[#4F8CFF] hover:underline">
                  Privacy Policy
                </a>
              </p>
            </div>

            {/* Trust badges */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <span className="text-[10px] text-[#A1A1AA] flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                SOC 2 Compliant
              </span>
              <span className="text-[10px] text-[#A1A1AA] flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                Read-only Access
              </span>
              <span className="text-[10px] text-[#A1A1AA] flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                No Code Stored
              </span>
            </div>
          </motion.div>
        </>
      )}
    </main>
  );
}
