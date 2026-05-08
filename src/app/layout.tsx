import { SessionProvider } from "@/providers/session-provider";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevProof AI — AI-Powered Developer Verification",
  description:
    "Analyze GitHub profiles with AI. Generate engineering skill reports, developer scores, and public verification pages.",
  keywords: ["developer", "AI", "GitHub", "profile", "verification", "engineering", "skills"],
  metadataBase: new URL("https://devproof-ai.mayyur.com"),
  openGraph: {
    title: "DevProof AI — AI-Powered Developer Verification",
    description:
      "Analyze GitHub profiles with AI. Generate engineering skill reports, developer scores, and public verification pages.",
    url: "https://devproof-ai.mayyur.com",
    siteName: "DevProof AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevProof AI",
    description: "AI-powered developer analysis and engineering skill verification platform.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-[#0B1020]" suppressHydrationWarning>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
