import { generateDeveloperReport } from "@/lib/ai-analysis";
import { auth } from "@/lib/auth";
import { saveReport } from "@/lib/reports";
import { GitHubStats, GitHubUser } from "@/types/github";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.accessToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const user = body.user as GitHubUser;
    const stats = body.stats as GitHubStats;

    if (!user || !stats) {
      return NextResponse.json({ error: "Missing profile data" }, { status: 400 });
    }

    const report = generateDeveloperReport(user, stats);

    // Persist the report
    await saveReport(user.login, report);

    return NextResponse.json({
      report,
      analyzedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Analysis failed:", error);
    return NextResponse.json({ error: "Analysis failed. Please try again." }, { status: 500 });
  }
}
