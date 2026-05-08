"use client";

import { GradientButton } from "@/components/shared/gradient-button";
import {
  UserSubscription,
  getRemainingAnalyses,
  getSubscriptionFromStorage,
  saveSubscriptionToStorage,
} from "@/lib/permissions";
import { motion } from "framer-motion";
import { BarChart3, Check, CreditCard, Crown, Loader2, Zap } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Script from "next/script";
import { useEffect, useState } from "react";

export default function BillingPage() {
  const searchParams = useSearchParams();
  const [sub, setSub] = useState<UserSubscription>({
    plan: "free",
    status: "none",
    currentPeriodEnd: null,
    razorpayCustomerId: null,
    razorpaySubscriptionId: null,
    analysesUsedThisMonth: 0,
  });
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);
  const showSuccess = searchParams.get("success") === "true";

  useEffect(() => {
    setSub(getSubscriptionFromStorage());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (showSuccess && mounted && sub.plan === "free") {
      const updated: UserSubscription = {
        ...sub,
        plan: "pro",
        status: "active",
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      };
      setSub(updated);
      saveSubscriptionToStorage(updated);
    }
  }, [showSuccess]);

  const handleUpgrade = async (plan: "pro" | "recruiter") => {
    setLoading(plan);
    try {
      const res = await fetch("/api/razorpay/create-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Payment service unavailable");
        setLoading(null);
        return;
      }

      const options = {
        key: data.keyId,
        subscription_id: data.subscriptionId,
        name: "DevProof AI",
        description: `${data.planName} Plan`,
        handler: async (response: {
          razorpay_payment_id: string;
          razorpay_subscription_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...response, plan }),
          });
          if (verifyRes.ok) {
            const updated: UserSubscription = {
              ...sub,
              plan,
              status: "active",
              currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
            };
            setSub(updated);
            saveSubscriptionToStorage(updated);
            window.location.href = "/billing?success=true";
          } else {
            alert("Payment verification failed");
          }
        },
        theme: { color: "#4F8CFF" },
      };

      const rzp = new (window as unknown as { Razorpay: new (opts: unknown) => { open: () => void } }).Razorpay(
        options,
      );
      rzp.open();
    } catch {
      alert("Payment service unavailable");
    } finally {
      setLoading(null);
    }
  };

  const remaining = getRemainingAnalyses(sub);
  const planIcons = { free: Zap, pro: Crown, recruiter: BarChart3 };
  const PlanIcon = planIcons[sub.plan];

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />

      <div className="max-w-3xl mx-auto space-y-6">
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-[#10b981]/30 bg-[#10b981]/10 p-4 flex items-center gap-3"
          >
            <Check className="w-5 h-5 text-[#10b981]" />
            <p className="text-sm text-[#10b981] font-medium">Payment successful! Your plan has been upgraded.</p>
          </motion.div>
        )}

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-xl font-bold text-white mb-1">Billing</h1>
          <p className="text-sm text-[#A1A1AA]">Manage your subscription and usage.</p>
        </motion.div>

        {/* Current Plan */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#4F8CFF]/10 flex items-center justify-center">
                <PlanIcon className="w-5 h-5 text-[#4F8CFF]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white capitalize">{sub.plan} Plan</p>
                <p className="text-xs text-[#A1A1AA]">
                  {sub.plan === "free" ? "Free forever" : sub.plan === "pro" ? "₹999/month" : "₹3,999/month"}
                </p>
              </div>
            </div>
            <span
              className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold ${
                sub.plan !== "free" && sub.status === "active"
                  ? "bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/20"
                  : "bg-white/5 text-[#A1A1AA] border border-white/10"
              }`}
            >
              {sub.plan === "free" ? "Free Tier" : sub.status === "active" ? "Active" : "Inactive"}
            </span>
          </div>
        </motion.div>

        {/* Usage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6"
        >
          <h2 className="text-sm font-semibold text-white mb-4">Usage This Month</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#A1A1AA]">AI Analyses</span>
              <span className="text-xs text-white font-medium">
                {sub.analysesUsedThisMonth} / {remaining === null ? "∞" : sub.analysesUsedThisMonth + remaining}
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] transition-all"
                style={{
                  width:
                    remaining === null
                      ? "10%"
                      : `${Math.min(100, (sub.analysesUsedThisMonth / (sub.analysesUsedThisMonth + (remaining || 1))) * 100)}%`,
                }}
              />
            </div>
            {remaining !== null && remaining <= 1 && (
              <p className="text-[10px] text-[#f59e0b]">
                {remaining === 0 ? "Limit reached. Upgrade for unlimited." : "1 analysis remaining."}
              </p>
            )}
          </div>
        </motion.div>

        {/* Upgrade */}
        {sub.plan === "free" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6"
          >
            <h2 className="text-sm font-semibold text-white mb-4">Upgrade Plan</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-[#4F8CFF]/20 bg-[#4F8CFF]/5">
                <p className="text-sm font-semibold text-white mb-1">Pro</p>
                <p className="text-xs text-[#A1A1AA] mb-3">₹999/month · Unlimited analyses</p>
                <GradientButton
                  variant="primary"
                  size="sm"
                  className="w-full gap-2 flex justify-center items-center"
                  onClick={() => handleUpgrade("pro")}
                  disabled={loading === "pro"}
                >
                  {loading === "pro" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Crown className="w-4 h-4" />}
                  Upgrade
                </GradientButton>
              </div>
              <div className="p-4 rounded-xl border border-[#8B5CF6]/20 bg-[#8B5CF6]/5">
                <p className="text-sm font-semibold text-white mb-1">Recruiter</p>
                <p className="text-xs text-[#A1A1AA] mb-3">₹3,999/month · Team features</p>
                <GradientButton
                  variant="secondary"
                  size="sm"
                  className="w-full gap-2 flex justify-center items-center"
                  onClick={() => handleUpgrade("recruiter")}
                  disabled={loading === "recruiter"}
                >
                  {loading === "recruiter" ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <BarChart3 className="w-4 h-4" />
                  )}
                  Upgrade
                </GradientButton>
              </div>
            </div>
          </motion.div>
        )}

        {sub.plan !== "free" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6"
          >
            <h2 className="text-sm font-semibold text-white mb-2">Manage</h2>
            <p className="text-xs text-[#A1A1AA] mb-4">
              To cancel or change your plan, contact support or manage via Razorpay.
            </p>
            <Link href="/pricing">
              <GradientButton variant="secondary" size="sm" className="gap-2 flex justify-center items-center">
                <CreditCard className="w-4 h-4" />
                View Plans
              </GradientButton>
            </Link>
          </motion.div>
        )}
      </div>
    </>
  );
}
