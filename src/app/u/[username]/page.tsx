import { PublicProfileView } from "@/components/public/profile-view";
import { getPublicProfileData } from "@/lib/github-public";
import { getLatestReport } from "@/lib/reports";
import { Metadata } from "next";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const profile = await getPublicProfileData(username);

  if (!profile) {
    return { title: "Developer Not Found — DevProof AI" };
  }

  const title = `${profile.user.name || profile.user.login} — DevProof AI`;
  const description = profile.user.bio
    ? `${profile.user.bio} | ${profile.totalStars} stars · ${profile.user.public_repos} repos`
    : `Developer profile for @${profile.user.login} | ${profile.totalStars} stars · ${profile.user.public_repos} repos`;

  const shareCardUrl = `https://devproof-ai.mayyur.com/api/share-card?name=${encodeURIComponent(profile.user.name || profile.user.login)}&username=${encodeURIComponent(profile.user.login)}&avatar=${encodeURIComponent(profile.user.avatar_url)}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "profile",
      url: `https://devproof-ai.mayyur.com/u/${username}`,
      images: [{ url: shareCardUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareCardUrl],
    },
  };
}

export default async function PublicProfilePage({ params }: Props) {
  const { username } = await params;
  const profile = await getPublicProfileData(username);

  if (!profile) {
    notFound();
  }

  // Try to load saved AI report
  const savedReport = await getLatestReport(username);

  return (
    <PublicProfileView
      user={profile.user}
      repos={profile.repos}
      languages={profile.languages}
      totalStars={profile.totalStars}
      totalForks={profile.totalForks}
      aiReport={savedReport?.report || null}
      lastAnalyzed={savedReport?.updatedAt || null}
    />
  );
}
