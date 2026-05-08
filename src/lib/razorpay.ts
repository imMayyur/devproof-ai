import Razorpay from "razorpay";

let razorpayInstance: InstanceType<typeof Razorpay> | null = null;

export function getRazorpay() {
  if (!razorpayInstance) {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      throw new Error("Razorpay credentials not configured");
    }
    razorpayInstance = new Razorpay({ key_id: keyId, key_secret: keySecret });
  }
  return razorpayInstance;
}

export const PLANS = {
  free: {
    name: "Free",
    price: 0,
    razorpayPlanId: null,
    limits: {
      analysesPerMonth: 3,
      pdfExport: false,
      advancedInsights: false,
      recruiterFeatures: false,
    },
  },
  pro: {
    name: "Pro",
    price: 999, // ₹999/month
    razorpayPlanId: process.env.RAZORPAY_PLAN_PRO || "",
    limits: {
      analysesPerMonth: -1,
      pdfExport: true,
      advancedInsights: true,
      recruiterFeatures: false,
    },
  },
  recruiter: {
    name: "Recruiter",
    price: 3999, // ₹3999/month
    razorpayPlanId: process.env.RAZORPAY_PLAN_RECRUITER || "",
    limits: {
      analysesPerMonth: -1,
      pdfExport: true,
      advancedInsights: true,
      recruiterFeatures: true,
    },
  },
} as const;

export type PlanType = keyof typeof PLANS;
