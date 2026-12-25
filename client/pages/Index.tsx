import { Suspense, lazy, useEffect } from "react";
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



const preloadSections = () => {
  void import("@/components/sections/capabilities-section");
  void import("@/components/sections/problem-section");
  void import("@/components/sections/funnel-section");
  void import("@/components/sections/map-pack-demo");
  void import("@/components/sections/terminal-section");
  void import("@/components/sections/work-section");
  void import("@/components/sections/projects-section");
  void import("@/components/sections/before-after-section");
  void import("@/components/sections/pricing-section");
  void import("@/components/sections/world-section");
  void import("@/components/sections/approach-section");
  void import("@/components/sections/recommendations-section");
  void import("@/components/sections/testimonials-section");
  void import("@/components/sections/calculator-section");
  void import("@/components/sections/tools-section");
  void import("@/components/sections/checklist-section");
  void import("@/components/sections/faq-section");
  void import("@/components/sections/booking-section");
  void import("@/components/sections/cta-section");
};

export default function Index() {
  useScrollReveal();
  useCardTilt();
  useEffect(() => {
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) { const id = ric(preloadSections, { timeout: 2000 }); return () => (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id); }
    const t = window.setTimeout(preloadSections, 800);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <SiteLayout>
      <HeroSection />
      <KeywordBand />
      <AboutSection />
      <SectionDivider />
        <Suspense fallback={null}><CapabilitiesSection /></Suspense>
        <Suspense fallback={null}><ProblemSection /></Suspense>
        <SectionDivider />
        <Suspense fallback={null}><FunnelSection /></Suspense>
        <Suspense fallback={null}><MapPackDemo /></Suspense>
        <Suspense fallback={null}><TerminalSection /></Suspense>
        <Suspense fallback={null}><WorkSection /></Suspense>
        <Suspense fallback={null}><ProjectsSection /></Suspense>
        <Suspense fallback={null}><BeforeAfterSection /></Suspense>
        <Suspense fallback={null}><PricingSection /></Suspense>
        <SectionDivider />
        <Suspense fallback={null}><WorldSection /></Suspense>
        <Suspense fallback={null}><ApproachSection /></Suspense>
        <Suspense fallback={null}><RecommendationsSection /></Suspense>
        <Suspense fallback={null}><TestimonialsSection /></Suspense>
        <Suspense fallback={null}><CalculatorSection /></Suspense>
        <Suspense fallback={null}><ToolsSection /></Suspense>
        <Suspense fallback={null}><ChecklistSection /></Suspense>
        <Suspense fallback={null}><FaqSection /></Suspense>
        <Suspense fallback={null}><BookingSection /></Suspense>
        <Suspense fallback={null}><CtaSection /></Suspense>
    </SiteLayout>
  );
}
