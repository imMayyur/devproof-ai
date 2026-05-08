import { PLANS, PlanType } from "@/lib/razorpay";

export interface UserSubscription {
  plan: PlanType;
  status: "active" | "canceled" | "past_due" | "none";
  currentPeriodEnd: string | null;
  razorpayCustomerId: string | null;
  razorpaySubscriptionId: string | null;
  analysesUsedThisMonth: number;
}

const DEFAULT_SUBSCRIPTION: UserSubscription = {
  plan: "free",
  status: "none",
  currentPeriodEnd: null,
  razorpayCustomerId: null,
  razorpaySubscriptionId: null,
  analysesUsedThisMonth: 0,
};

export function getSubscriptionFromStorage(): UserSubscription {
  if (typeof window === "undefined") return DEFAULT_SUBSCRIPTION;
  try {
    const stored = localStorage.getItem("devproof_subscription");
    if (stored) {
      const parsed = JSON.parse(stored);
      // Reset usage if month changed
      const lastReset = localStorage.getItem("devproof_usage_reset");
      const currentMonth = new Date().toISOString().slice(0, 7);
      if (lastReset !== currentMonth) {
        parsed.analysesUsedThisMonth = 0;
        localStorage.setItem("devproof_usage_reset", currentMonth);
        localStorage.setItem("devproof_subscription", JSON.stringify(parsed));
      }
      return parsed;
    }
  } catch {}
  return DEFAULT_SUBSCRIPTION;
}

export function saveSubscriptionToStorage(sub: UserSubscription) {
  if (typeof window === "undefined") return;
  localStorage.setItem("devproof_subscription", JSON.stringify(sub));
}

export function canRunAnalysis(sub: UserSubscription): boolean {
  const limits = PLANS[sub.plan].limits;
  if (limits.analysesPerMonth === -1) return true;
  return sub.analysesUsedThisMonth < limits.analysesPerMonth;
}

export function getRemainingAnalyses(sub: UserSubscription): number | null {
  const limits = PLANS[sub.plan].limits;
  if (limits.analysesPerMonth === -1) return null;
  return Math.max(0, limits.analysesPerMonth - sub.analysesUsedThisMonth);
}

export function canAccessFeature(
  sub: UserSubscription,
  feature: "pdfExport" | "advancedInsights" | "recruiterFeatures",
): boolean {
  return PLANS[sub.plan].limits[feature];
}

export function isPro(sub: UserSubscription): boolean {
  return sub.plan === "pro" || sub.plan === "recruiter";
}

export function isRecruiter(sub: UserSubscription): boolean {
  return sub.plan === "recruiter";
}
