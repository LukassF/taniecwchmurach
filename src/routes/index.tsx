import { createFileRoute } from "@tanstack/react-router";

import { Calculator } from "@/components/sections/calculator";
import { ContactForm } from "@/components/sections/contact-form";
import { Faq, FAQS } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Navbar } from "@/components/sections/navbar";
import { Pricing } from "@/components/sections/pricing";
import { Testimonials } from "@/components/sections/testimonials";
import { VideoSection } from "@/components/sections/video-section";
import { WhatsInTheBox } from "@/components/sections/whats-in-the-box";

const TITLE = "TaniecWObłokach – Pachnący Suchy Lód na Pierwszy Taniec Weselny";
const DESCRIPTION =
  "Gotowe zestawy suchego lodu spożywczego na pierwszy taniec — odważone na Wasz moment, z olejkiem zapachowym, rękawicami i kartą z instrukcją. Dostawa kurierem na terenie całej Polski.";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://taniecwoblokach.pl/" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { "script:ld+json": faqJsonLd },
    ],
    links: [{ rel: "canonical", href: "https://taniecwoblokach.pl/" }],
  }),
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
      <ContactForm />
      <Footer />
    </div>
  );
}
