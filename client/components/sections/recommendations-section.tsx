import { useState } from "react";
import { ExternalLink, Quote } from "lucide-react";
import { LinkedInIcon } from "@/components/common/brand-icons";
import SectionHeading from "@/components/common/section-heading";
import { LINKEDIN_URL, RECOMMENDATIONS, type Recommendation } from "@/data/recommendations";
import { RECOMMENDATION_AVATARS } from "@/data/recommendation-avatars";

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function RecCard({ r, featured = false }: { r: Recommendation; featured?: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const avatar = RECOMMENDATION_AVATARS[r.name];
  const paragraphs = expanded ? r.text : r.text.slice(0, featured ? 2 : 1);
  const hasMore = r.text.length > paragraphs.length;

  return (
    <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-blue-300/20 bg-gradient-to-br from-blue-500/[0.14] via-slate-950/90 to-violet-500/[0.10] p-6 shadow-[0_18px_40px_rgba(0,0,0,0.42)] transition duration-300 [transform-style:preserve-3d] hover:-translate-y-1 hover:border-sky-300/50 hover:shadow-[0_24px_50px_rgba(37,99,235,0.28)] sm:p-7">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sky-400/20 blur-3xl"
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          {avatar ? (
            <img
              src={avatar}
              alt={r.name}
              loading="lazy"
              className="h-14 w-14 shrink-0 rounded-full border border-sky-300/40 object-cover shadow-[0_8px_20px_rgba(37,99,235,0.35)]"
            />
          ) : (
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-sm font-bold text-white shadow-[0_8px_20px_rgba(37,99,235,0.35)]">
              {initials(r.name)}
            </span>
          )}
          <div className="min-w-0">
            <p className="font-display text-lg font-semibold text-white">{r.name}</p>
            <p className="line-clamp-2 text-xs leading-relaxed text-sky-200/70" title={r.headline}>
              {r.headline}
            </p>
          </div>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#0A66C2]">
          <LinkedInIcon className="h-3.5 w-3.5" /> LinkedIn
        </span>
      </div>

      <Quote className="relative mt-6 h-6 w-6 text-sky-300/70" />
      <div className="relative mt-2 space-y-3 text-sm leading-relaxed text-blue-50/90">
        {paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>

      {(hasMore || expanded) && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="relative mt-4 self-start text-sm font-semibold text-sky-300 transition hover:text-sky-200"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}

      <p className="relative mt-auto border-t border-white/10 pt-4 text-xs text-white/45">
        <span className="mt-5 block">
          {r.relation} · {r.date}
        </span>
      </p>
    </article>
  );
}

export default function RecommendationsSection() {
  return (
    <section id="recommendations" className="border-t border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Recommended on LinkedIn"
          title="What people say about working with me"
          center
        />
        <p className="reveal mx-auto mt-5 max-w-2xl text-center text-white/60">
          Recommendations from clients and teammates, copied word for word from my LinkedIn profile.
        </p>

        <div className="relative mt-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#050816]/80 to-transparent sm:w-16"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#050816]/80 to-transparent sm:w-16"
          />
          <div className="grid items-stretch gap-6 md:grid-cols-2">
            {RECOMMENDATIONS.map((r, i) => (
              <div key={r.name} className={i === 0 ? "md:col-span-2" : ""}>
                <RecCard r={r} featured={i === 0} />
              </div>
            ))}
          </div>
        </div>

        <div className="reveal mt-10 text-center">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            className="magnetic btn-shimmer inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            See them on LinkedIn <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
