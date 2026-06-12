import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { WhatIsLyra } from "@/components/landing/WhatIsLyra";
import { UseCases } from "@/components/landing/UseCases";
import { Tokenomics } from "@/components/landing/Tokenomics";
import { Roadmap } from "@/components/landing/Roadmap";
import { Steps } from "@/components/landing/Steps";
import { Partners } from "@/components/landing/Partners";
import { JoinCTA } from "@/components/landing/JoinCTA";
import { FAQ } from "@/components/landing/FAQ";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lyra — Powering Everyday Utility" },
      {
        name: "description",
        content:
          "Lyra is a simple, secure utility token built for everyday payments, rewards, and access.",
      },
      { property: "og:title", content: "Lyra — Powering Everyday Utility" },
      {
        property: "og:description",
        content: "A next-gen utility token for everyday payments, rewards, and access.",
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <WhatIsLyra />
      <UseCases />
      <Tokenomics />
      <Roadmap />
      <Steps />
      <Partners />
      <JoinCTA />
      <FAQ />
      <Footer />
    </main>
  );
}
