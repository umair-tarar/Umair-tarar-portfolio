import { useState } from "react";
import { GraduationCap, Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/common/section-heading";
import { CONTACT } from "@/data/site";

const FOCUS = [
  "Local SEO",
  "Google Business Profile",
  "Meta Ads",
  "Social Media",
  "Lead Generation",
  "WordPress",
];

function VideoModal({ url, onClose }: { url: string; onClose: () => void }) {
  const isFile = /\.(mp4|webm)(\?|$)/i.test(url);
  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-black"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close video"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white"
        >
          <X size={18} />
        </button>
        <div className="aspect-video">
          {isFile ? (
            <video src={url} controls autoPlay className="h-full w-full" />
          ) : (
            <iframe
              src={url}
              title="Intro video"
              className="h-full w-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default function AboutSection() {
  const [video, setVideo] = useState(false);

  return (
    <section id="about" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Proof card */}
          <div className="reveal tilt relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-brand/25 blur-3xl" />
            <div className="overflow-hidden rounded-[2rem] border border-brand/40 bg-gradient-to-br from-[#0b1e4b] via-[#071633] to-black p-8 shadow-glow-lg sm:p-10">
              <p className="font-display text-6xl font-extrabold leading-none text-brand sm:text-7xl">9<span className="text-white">+</span></p>
              <h3 className="mt-4 text-xl font-bold text-white">Projects live in one portfolio</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">Client portfolios, sample portfolios and a live SaaS, all designed and built by me and shown below in Recent Projects.</p>
              <ul className="mt-6 space-y-4 text-sm text-white/80">
                <li className="flex gap-3"><span className="text-brand">→</span><span><strong className="text-white">Client portfolios</strong> for freelancers and consultants, with services, case studies and WhatsApp chat in one link.</span></li>
                <li className="flex gap-3"><span className="text-brand">→</span><span><strong className="text-white">PureListVerifier</strong>, a live email verification SaaS I built and run.</span></li>
                <li className="flex gap-3"><span className="text-brand">→</span><span><strong className="text-white">Local SEO and Meta Ads</strong> that help local businesses get found on Google Maps and turn searches into calls.</span></li>
              </ul>
              <a href="#book" className="magnetic btn-shimmer mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 font-semibold text-brand-foreground shadow-glow-lg transition hover:bg-brand-dark">Do you want the same for your business?</a>
            </div>
          </div>

          {/* Text */}
          <div>
            <SectionHeading eyebrow="About Me" title="Helping local businesses get found and chosen" />
            <div className="reveal mt-8 space-y-5 text-foreground/70">
              <p>
                I'm <span className="font-semibold text-white">Muhammad Umair Tarar</span>, a
                results-driven Digital Marketer and Local SEO Specialist. I help
                local businesses rank on Google Maps, and I back that up with
                social media, Meta Ads and lead generation, so the people who
                find you are also the people who buy.
              </p>
              <p>
                My background spans social media marketing, SEO campaigns,
                WordPress sites and business development in construction and
                estimation. That mix means I think about the whole journey, from
                the first search to the final phone call.
              </p>
            </div>

            <div className="reveal mt-6 flex flex-wrap gap-2">
              {FOCUS.map((f) => (
                <span
                  key={f}
                  className="glass rounded-full px-4 py-1.5 text-xs font-medium text-white/85"
                >
                  {f}
                </span>
              ))}
            </div>

            <div className="reveal mt-6 space-y-2 text-sm text-foreground/60">
              <div className="flex items-center gap-2">
                <GraduationCap size={16} className="text-brand" />
                Bachelor of Computer Science, Riphah International University
              </div>
            </div>

            <div className="reveal mt-8 flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="magnetic btn-shimmer rounded-full bg-brand px-7 text-brand-foreground shadow-glow-lg hover:bg-brand-dark"
              >
                <a href="#book">Book a Free Call</a>
              </Button>
              {CONTACT.introVideoUrl && (
                <button
                  type="button"
                  onClick={() => setVideo(true)}
                  className="group inline-flex items-center gap-3 text-sm font-semibold text-white"
                >
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                    <span className="absolute inset-0 animate-ping rounded-full bg-brand/40" />
                    <Play size={18} className="relative text-white" fill="currentColor" />
                  </span>
                  Watch my 1-minute intro
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      {video && CONTACT.introVideoUrl && (
        <VideoModal url={CONTACT.introVideoUrl} onClose={() => setVideo(false)} />
      )}
    </section>
  );
}
