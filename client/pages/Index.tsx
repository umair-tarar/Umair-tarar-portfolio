import { Suspense, lazy } from "react";
import HeroSection from "@/components/sections/hero-section";
import KeywordBand from "@/components/sections/keyword-band";
import AboutSection from "@/components/sections/about-section";
import SectionDivider from "@/components/common/section-divider";
import { SiteLayout } from "@/components/layout/site-layout";
import { useCardTilt, useScrollReveal } from "@/hooks/use-site-effects";

// Below-the-fold sections are split into separate chunks so the first
// screen loads fast; they stream in right after without changing the design.
const CapabilitiesSection = lazy(() => import("@/components/sections/capabilities-section"));
const ProblemSection = lazy(() => import("@/components/sections/problem-section"));
const FunnelSection = lazy(() => import("@/components/sections/funnel-section"));
const MapPackDemo = lazy(() => import("@/components/sections/map-pack-demo"));
const TerminalSection = lazy(() => import("@/components/sections/terminal-section"));
const WorkSection = lazy(() => import("@/components/sections/work-section"));
const ProjectsSection = lazy(() => import("@/components/sections/projects-section"));
const BeforeAfterSection = lazy(() => import("@/components/sections/before-after-section"));
const PricingSection = lazy(() => import("@/components/sections/pricing-section"));
const WorldSection = lazy(() => import("@/components/sections/world-section"));
const ApproachSection = lazy(() => import("@/components/sections/approach-section"));
const RecommendationsSection = lazy(() => import("@/components/sections/recommendations-section"));
const TestimonialsSection = lazy(() => import("@/components/sections/testimonials-section"));
const CalculatorSection = lazy(() => import("@/components/sections/calculator-section"));
const ToolsSection = lazy(() => import("@/components/sections/tools-section"));
const ChecklistSection = lazy(() => import("@/components/sections/checklist-section"));
const FaqSection = lazy(() => import("@/components/sections/faq-section"));
const BookingSection = lazy(() => import("@/components/sections/booking-section"));
const CtaSection = lazy(() => import("@/components/sections/cta-section"));

export default function Index() {
  useScrollReveal();
  useCardTilt();

  return (
    <SiteLayout>
      <HeroSection />
      <KeywordBand />
      <AboutSection />
      <SectionDivider />
      <Suspense fallback={null}>
        <CapabilitiesSection />
        <ProblemSection />
        <SectionDivider />
        <FunnelSection />
        <MapPackDemo />
        <TerminalSection />
        <WorkSection />
        <ProjectsSection />
        <BeforeAfterSection />
        <PricingSection />
        <SectionDivider />
        <WorldSection />
        <ApproachSection />
        <RecommendationsSection />
        <TestimonialsSection />
        <CalculatorSection />
        <ToolsSection />
        <ChecklistSection />
        <FaqSection />
        <BookingSection />
        <CtaSection />
      </Suspense>
    </SiteLayout>
  );
}
