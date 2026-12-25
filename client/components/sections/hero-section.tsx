import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  MapPin,
  Navigation,
  Phone,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ROTATING_WORDS } from "@/data/site";
import ScrambleText from "@/components/common/scramble-text";

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % ROTATING_WORDS.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-grid align-baseline">
      {/* Invisible longest word reserves width/height so rotation never shifts layout */}
      <span aria-hidden className="invisible col-start-1 row-start-1 whitespace-nowrap">Nearby Customers</span>
      <span key={i} className="word-swap brand-gradient col-start-1 row-start-1 whitespace-nowrap">
        {ROTATING_WORDS[i]}
      </span>
    </span>
  );
}


const HeroSection = () => {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div aria-hidden className="hero-bg">
        <div className="aurora aurora-a" />
        <div className="aurora aurora-b" />
        <div className="hero-grid" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 pb-20 pt-10 lg:grid-cols-2 lg:pt-16">
        <div>
          <span
            style={{ animationDelay: "0ms" }}
            className="hero-in glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-white/80"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            Booking new clients this month
          </span>

          <p
            style={{ animationDelay: "40ms" }}
            className="hero-in mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-brand"
          >
            <ScrambleText text="Digital Marketer & Local SEO Specialist" delay={0} duration={500} />
          </p>

          <h1
            style={{ animationDelay: "80ms" }}
            className="hero-in mt-3 text-balance text-4xl font-semibold leading-[1.1] text-foreground sm:text-5xl lg:text-6xl"
          >
            Get found on <RotatingWord />
            <span className="block text-white/95">and turn searches into customers.</span>
          </h1>

          <p
            style={{ animationDelay: "120ms" }}
            className="hero-in mt-6 max-w-xl text-base text-foreground/70 sm:text-lg"
          >
            I'm Muhammad Umair Tarar. I help local businesses rank higher on
            Google Maps and grow with SEO, social media and Meta Ads, turning
            attention into calls, bookings and loyal customers.
          </p>

          <div
            style={{ animationDelay: "160ms" }}
            className="hero-in mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#book"
              className="magnetic btn-shimmer group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 font-semibold text-brand-foreground shadow-glow-lg transition hover:bg-brand-dark"
            >
              Book a Free Audit
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <Link
              to="/resume"
              className="magnetic inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3 font-semibold text-white transition hover:bg-white/5"
            >
              View Resume
            </Link>
          </div>

          <div
            style={{ animationDelay: "200ms" }}
            className="hero-in mt-8 max-w-md rounded-2xl border border-white/10 bg-white/5 p-4 text-sm"
          >
            <p className="font-semibold text-foreground">
              "Muhammad Umair elevated our social performance in no time."
            </p>
            <p className="mt-1 text-xs text-foreground/50">— Azka Khan</p>
          </div>
        </div>

        {/* 3D scene + timeline */}
        <div className="space-y-6">
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-brand/25 blur-3xl" />
            <div className="rounded-[2rem] bg-gradient-to-br from-brand via-accent2/60 to-brand-dark p-[2px] shadow-glow-lg">
              <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-background">
                <img src="/umair.webp" alt="Muhammad Umair Tarar" className="aspect-[4/5] w-full object-cover object-top" fetchPriority="high" decoding="async" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/85 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-xl font-bold text-white">Muhammad Umair Tarar</p>
                  <p className="text-sm text-white/70">Digital Marketer &amp; Local SEO Specialist</p>
                </div>
              </div>
            </div>
            {CHIPS.map(({ icon: Icon, label, pos, delay }) => (
              <div key={label} className={`glass absolute ${pos} flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white shadow-glow`} style={{ animation: `float 6s ease-in-out ${delay} infinite` }}>
                <Icon size={13} className="text-brand" />{label}
              </div>
            ))}
          </div>

          <article className="card-premium reveal px-8 pb-8 pt-7">
            <div className="space-y-6 text-sm text-foreground/70">
              <span className="text-xs uppercase tracking-[0.3em] text-foreground/60">
                Timeline
              </span>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent2" />
                  <div>
                    <p className="font-semibold text-foreground">
                      Digital Marketer &amp; Local SEO Specialist
                    </p>
                    <p className="text-xs text-foreground/60">
                      Managed client acquisition, local and on-page SEO
                      campaigns, WordPress sites, and social media growth
                      strategies across channels.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary/80" />
                  <div>
                    <p className="font-semibold text-foreground">
                      Business Development Manager
                    </p>
                    <p className="text-xs text-foreground/60">
                      Led construction and estimation pipelines, refined
                      strategies, optimized leads, and strengthened industry
                      network.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary shadow-[0_0_18px_rgba(8,81,192,0.15)]" />
                  <div>
                    <p className="font-semibold text-foreground">
                      Lead Generation Expert
                    </p>
                    <p className="text-xs text-foreground/60">
                      Targeted architects and estimation services, building
                      campaigns, optimizing outreach, and improving conversion
                      metrics.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
