import { AIScorePreview } from "@/components/landing/ai-score-preview";
import { DashboardPreview } from "@/components/landing/dashboard-preview";
import { FAQ } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { Navbar } from "@/components/landing/navbar";
import { Pricing } from "@/components/landing/pricing";
// import { TrustedBy } from "@/components/landing/trusted-by";

export default function LandingPage() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      {/* <TrustedBy /> */}
      <AIScorePreview />
      <DashboardPreview />
      <Features />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
