import React from "react";

import Features from "~/components/ui/Features";
import Hero from "~/components/ui/Hero";
import PageDivider from "~/components/ui/PageDivider";

const LogoCloud = React.lazy(() => import("~/components/ui/LogoCloud"));
const FeaturesForAll = React.lazy(
  () => import("~/components/ui/FeaturesForAll"),
);
const ChartExamples = React.lazy(() => import("~/components/ui/ChartExamples"));
const Cta = React.lazy(() => import("~/components/ui/Cta"));
const WhatsNew = React.lazy(() => import("~/components/ui/WhatsNew"));
const SocialProof = React.lazy(() => import("~/components/ui/SocialProof"));

export default function Home() {
  return (
    <main className="flex flex-col overflow-hidden">
      <Hero />
      <SocialProof />
      <LogoCloud />
      <PageDivider className="mt-16" />
      <WhatsNew />
      <FeaturesForAll />
      <ChartExamples />
      <PageDivider className="mt-44" />
      <Features />
      <Cta />
    </main>
  );
}
