import { auth } from "@/lib/auth";
import { getRazorpay, PLANS, PlanType } from "@/lib/razorpay";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const plan = body.plan as PlanType;

    if (!plan || !PLANS[plan] || plan === "free") {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const planConfig = PLANS[plan];
    if (!planConfig.razorpayPlanId) {
      return NextResponse.json(
        { error: "Razorpay plan not configured. Create a subscription plan in Razorpay dashboard." },
        { status: 503 },
      );
    }

    const razorpay = getRazorpay();

    // Create a subscription
    const subscription = await razorpay.subscriptions.create({
      plan_id: planConfig.razorpayPlanId,
      total_count: 12, // 12 months max
      quantity: 1,
      notes: {
        email: session.user.email,
        plan,
        username: session.user.username || "",
      },
    });

    return NextResponse.json({
      subscriptionId: subscription.id,
      keyId: process.env.RAZORPAY_KEY_ID,
      amount: planConfig.price * 100, // paise
      planName: planConfig.name,
    });
  } catch (error) {
    console.error("Razorpay subscription error:", error);
    return NextResponse.json({ error: "Failed to create subscription" }, { status: 500 });
  }
}
