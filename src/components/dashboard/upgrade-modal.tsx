"use client";

import { GradientButton } from "@/components/shared/gradient-button";
import { getSubscriptionFromStorage, saveSubscriptionToStorage } from "@/lib/permissions";
import { motion } from "framer-motion";
import { Check, Crown, Loader2, X } from "lucide-react";
import { useState } from "react";

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  feature?: string;
}

export function UpgradeModal({ isOpen, onClose, feature }: UpgradeModalProps) {
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleUpgrade = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/razorpay/create-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "pro" }),
      });
      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Payment service unavailable. Configure Razorpay to enable payments.");
        setLoading(false);
        return;
      }

      // Open Razorpay checkout
      const options = {
        key: data.keyId,
        subscription_id: data.subscriptionId,
        name: "DevProof AI",
        description: `${data.planName} Plan — Monthly`,
        handler: async (response: {
          razorpay_payment_id: string;
          razorpay_subscription_id: string;
          razorpay_signature: string;
        }) => {
          // Verify payment on server
          const verifyRes = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...response, plan: "pro" }),
          });

          if (verifyRes.ok) {
            const sub = getSubscriptionFromStorage();
            saveSubscriptionToStorage({ ...sub, plan: "pro", status: "active" });
            window.location.href = "/billing?success=true";
          } else {
            alert("Payment verification failed. Contact support.");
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
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-md rounded-2xl border border-[#4F8CFF]/20 bg-[#121826] p-6 shadow-2xl shadow-[#4F8CFF]/10"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-[#A1A1AA] hover:text-white">
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6] flex items-center justify-center mx-auto mb-3">
            <Crown className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-lg font-bold text-white">Upgrade to Pro</h3>
          <p className="text-sm text-[#A1A1AA] mt-1">
            {feature
              ? `"${feature}" requires a Pro subscription.`
              : "Unlock unlimited AI analyses and premium features."}
          </p>
        </div>

        <div className="space-y-2.5 mb-6">
          {[
            "Unlimited AI analyses",
            "Advanced engineering insights",
            "AI architecture analysis",
            "Role recommendations",
            "PDF export",
            "Priority processing",
          ].map((f) => (
            <div key={f} className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-[#4F8CFF]" />
              <span className="text-sm text-[#A1A1AA]">{f}</span>
            </div>
          ))}
        </div>

        <GradientButton variant="primary" size="lg" className="w-full gap-2" onClick={handleUpgrade} disabled={loading}>
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Crown className="w-5 h-5" />}
          {loading ? "Loading..." : "Upgrade — ₹999/month"}
        </GradientButton>

        <p className="text-center text-[10px] text-[#A1A1AA] mt-3">
          Cancel anytime. Supports UPI, cards, and netbanking.
        </p>
      </motion.div>
    </div>
  );
}
