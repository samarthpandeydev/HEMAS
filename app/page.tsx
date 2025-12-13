"use client";

import { Hero } from "@/components/hero";
import { SecondSection } from "@/components/second-section";
import { CoreProblemSection } from "@/components/core-problem-section";
import { ScrollSection } from "@/components/scroll-section";
import { EnterpriseHeroSection } from "@/components/enterprise-hero-section";
import { CustomerSegmentsSection } from "@/components/customer-segments-section";
import { DataWorkflowsSection } from "@/components/data-workflows-section";
import { FeaturesList } from "@/components/features-list";
import { CapabilitiesSection } from "@/components/capabilities-section";
import { SolutionsSection } from "@/components/solutions-section";
import { InfrastructureSection } from "@/components/infrastructure-section";
import { SystemArchitectureSection } from "@/components/SystemArchitectureSection";
import { ResearchSection } from "@/components/research-section";
import { FinalCtaSection } from "@/components/final-cta-section";
import { TechNode } from "@/components/tech-node";
import { Leva } from "leva";

export default function Home() {
  return (
    <>
      <Hero />
      <SecondSection />
      <CoreProblemSection />
      <SolutionsSection />
      <CustomerSegmentsSection />
      <FeaturesList />
      <ResearchSection />
      <FinalCtaSection />
      <Leva hidden />
    </>
  );
}
