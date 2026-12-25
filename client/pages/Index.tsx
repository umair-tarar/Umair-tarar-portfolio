import { Suspense, lazy, useEffect, useRef, useState, type ReactNode } from "react";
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


/** Mounts a below-fold section only when it is near the viewport, so its
 * chunk (and any 3D scene inside) never competes with the first screen. */
function LazySection({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setMounted(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setMounted(true); io.disconnect(); }
    }, { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref}>{mounted ? children : <div aria-hidden className="min-h-[760px]" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 760px" }} />}</div>;
}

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
        <LazySection><CapabilitiesSection /></LazySection>
        <LazySection><ProblemSection /></LazySection>
        <SectionDivider />
        <LazySection><FunnelSection /></LazySection>
        <LazySection><MapPackDemo /></LazySection>
        <LazySection><TerminalSection /></LazySection>
        <LazySection><WorkSection /></LazySection>
        <LazySection><ProjectsSection /></LazySection>
        <LazySection><BeforeAfterSection /></LazySection>
        <LazySection><PricingSection /></LazySection>
        <SectionDivider />
        <LazySection><WorldSection /></LazySection>
        <LazySection><ApproachSection /></LazySection>
        <LazySection><RecommendationsSection /></LazySection>
        <LazySection><TestimonialsSection /></LazySection>
        <LazySection><CalculatorSection /></LazySection>
        <LazySection><ToolsSection /></LazySection>
        <LazySection><ChecklistSection /></LazySection>
        <LazySection><FaqSection /></LazySection>
        <LazySection><BookingSection /></LazySection>
        <LazySection><CtaSection /></LazySection>
      </Suspense>
    </SiteLayout>
  );
}
