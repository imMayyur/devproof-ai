import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { DashboardError } from "@/components/dashboard/dashboard-error";
import { auth } from "@/lib/auth";
import { getDeveloperProfile } from "@/lib/github";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.accessToken) {
    redirect("/login");
  }

  try {
    const profile = await getDeveloperProfile(session.accessToken);

    return (
      <DashboardContent user={profile.user} stats={profile.stats} repos={profile.repos} insights={profile.insights} />
    );
  } catch (error) {
    console.error("Dashboard data fetch failed:", error);
    return <DashboardError />;
  }
}
