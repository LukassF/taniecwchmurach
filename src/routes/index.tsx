import { createFileRoute } from "@tanstack/react-router";

import { Calculator } from "@/components/sections/calculator";
import { Faq } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Navbar } from "@/components/sections/navbar";
import { Pricing } from "@/components/sections/pricing";
import { Testimonials } from "@/components/sections/testimonials";
import { VideoSection } from "@/components/sections/video-section";
import { WhatsInTheBox } from "@/components/sections/whats-in-the-box";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Calculator />
      <HowItWorks />
      <VideoSection />
      <WhatsInTheBox />
      <Pricing />
      <Testimonials />
      <Faq />
      <Footer />
    </div>
  );
}
