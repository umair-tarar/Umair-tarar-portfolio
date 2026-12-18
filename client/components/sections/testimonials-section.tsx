import React from "react";
import { Star } from "lucide-react";
import { TESTIMONIAL_AVATARS } from "@/data/testimonial-avatars";

type Testimonial = {
  quote: string;
  name: string;
  title: string;
  rating?: number;
};

const testimonials = [
  // Social Media & SMM Reviews
  {
    quote:
      "I worked with Muhammad Umair Tarar for Social Media Marketing and I’m very satisfied. He understood my brand style and created content that felt natural and engaging. My audience response improved noticeably.",
    name: "Azka Khan",
    title: "Client",
    rating: 5,
  },
  {
    quote:
      "Umair handled our social media with creativity and consistency. From designing posts to running campaigns, everything was done in a professional way. Our online presence looks much stronger now.",
    name: "Cebrix Marketing",
    title: "Company",
    rating: 5,
  },
  {
    quote:
      "I hired Umair for SMM and he did a great job. His posts were consistent and engaging, and he managed the accounts with proper attention. Very reliable service.",
    name: "Hamza Sheikh",
    title: "Client",
    rating: 5,
  },
  {
    quote:
      "Umair managed my pages with a clear plan. The growth in interaction was natural and steady. He is easy to work with and very professional.",
    name: "Laiba Asghar",
    title: "Client",
    rating: 5,
  },
  {
    quote:
      "Thanks to Umair, my social media looks more organized and professional. The content feels relevant and the audience is more active now.",
    name: "Hassan Malik",
    title: "Client",
    rating: 5,
  },
  {
    quote:
      "Umair’s way of handling SMM is practical and results-focused. Within two months, my business visibility improved and I could see more customer engagement.",
    name: "Sana Khalid",
    title: "Client",
    rating: 5,
  },

  // Digital Media Marketing Reviews
  {
    quote:
      "We worked with Muhammad Umair Tarar for Digital Media Marketing. His campaigns helped us reach more people and improved our online visibility. The reporting was clear and the work was professional.",
    name: "Tech-Hub Faisalabad",
    title: "Organization — Digital Media Marketing",
    rating: 5,
  },
  {
    quote:
      "Umair managed my brand’s digital presence from the ground up. He took care of content and campaigns with great attention. I’m happy with the steady growth I’ve seen.",
    name: "Fatima Tarar",
    title: "Client — Digital Media Marketing",
    rating: 5,
  },
  {
    quote:
      "Umair’s digital marketing work has been very effective. He used the right strategies to bring more relevant visitors and leads to my business.",
    name: "Bilal Zafar",
    title: "Client — Digital Media Marketing",
    rating: 5,
  },
  {
    quote:
      "He is professional and knows how to run campaigns that bring genuine customers. My business started to reach the right audience online.",
    name: "Hira Imtiaz",
    title: "Client — Digital Media Marketing",
    rating: 5,
  },
  {
    quote:
      "Umair understands digital marketing well. His approach is both data-based and creative. I noticed real improvements in my online presence.",
    name: "Ahmed Raza",
    title: "Client — Digital Media Marketing",
    rating: 5,
  },
  {
    quote:
      "Our digital marketing was handled very smoothly by Umair. He provided regular updates and worked with full commitment. I highly recommend him.",
    name: "Mariam Khalid",
    title: "Client — Digital Media Marketing",
    rating: 5,
  },

  // Local SEO Reviews
  {
    quote:
      "Umair managed our Local SEO and Social Media together. We started showing up in Google Maps, and the number of inquiries increased. His work was very effective and professional.",
    name: "HyperNexis",
    title: "Company — Local SEO",
    rating: 5,
  },
  {
    quote:
      "I hired Umair for Local SEO and within a few months, my business appeared in the top 3 results for important keywords. This brought more calls and customers.",
    name: "Saad Farooq",
    title: "Client — Local SEO",
    rating: 5,
  },
  {
    quote:
      "Umair worked on my Google Business Profile and improved our local search visibility. The results were clear and helpful for my business.",
    name: "Ayesha Noman",
    title: "Client — Local SEO",
    rating: 5,
  },
  {
    quote:
      "Umair handled SEO for my business in a very transparent way. He explained the steps, shared reports, and achieved good results in a reasonable time.",
    name: "Salman Javed",
    title: "Client — Local SEO",
    rating: 5,
  },
  {
    quote:
      "He is professional, responsive, and result-oriented. Umair helped me improve my local search presence and attract more customers.",
    name: "Nida Shah",
    title: "Client — Local SEO",
    rating: 5,
  },
  {
    quote:
      "Local SEO was new to me but Umair made the process easy to understand. Thanks to his work, my business now gets regular calls through Google Maps.",
    name: "Danish Ali",
    title: "Client — Local SEO",
    rating: 5,
  },
];

const getInitials = (name: string) => {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase();
};

const TestimonialCard = ({ item }: { item: Testimonial }) => {
  const avatar = TESTIMONIAL_AVATARS[item.name];
  return (
    <article className="group relative w-full overflow-hidden rounded-3xl border border-blue-300/20 bg-gradient-to-br from-blue-500/[0.14] via-slate-950/90 to-violet-500/[0.10] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.42)] transition duration-300 [transform-style:preserve-3d] hover:-translate-y-1 hover:border-sky-300/50 hover:shadow-[0_24px_50px_rgba(37,99,235,0.28)]">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sky-400/20 blur-3xl"
      />
      <div className="relative flex items-center gap-1" aria-label={`${item.rating ?? 5} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className="h-4 w-4 fill-yellow-400 text-yellow-400"
            strokeWidth={1}
          />
        ))}
      </div>
      <p className="relative mt-3 text-sm leading-relaxed text-blue-50/90">
        “{item.quote}”
      </p>
      <footer className="relative mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
        {avatar ? (
          <img
            src={avatar}
            alt={item.name}
            loading="lazy"
            className="h-11 w-11 shrink-0 rounded-full border border-sky-300/40 object-cover shadow-[0_8px_20px_rgba(37,99,235,0.35)]"
          />
        ) : (
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-xs font-bold text-white">
            {getInitials(item.name)}
          </span>
        )}
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-white">
            {item.name}
          </span>
          <span className="block truncate text-xs text-sky-200/70">
            {item.title}
          </span>
        </span>
      </footer>
    </article>
  );
};

const MarqueeColumn = ({
  items,
  reverse = false,
  duration,
  className = "",
}: {
  items: Testimonial[];
  reverse?: boolean;
  duration: string;
  className?: string;
}) => (
  <div className={"min-w-0 " + className}>
    <div
      className="testimonial-marquee-column flex flex-col gap-4"
      style={{
        animationDuration: duration,
        animationDirection: reverse ? "reverse" : "normal",
      }}
    >
      {[...items, ...items].map((item, idx) => (
        <TestimonialCard key={`${item.name}-${idx}`} item={item} />
      ))}
    </div>
  </div>
);

export const TestimonialsSection = () => {
  const columns = [
    testimonials.slice(0, 6),
    testimonials.slice(6, 12),
    testimonials.slice(12, 18),
  ];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-to-b from-black/60 via-background to-background py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-sky-300">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">
            What <span className="text-sky-400">Clients</span> Say
          </h2>
          <p className="text-sm text-foreground/60">
            Real feedback from clients, companies and local businesses.
          </p>
        </div>

        <div className="relative mt-12">
          <div className="testimonial-marquee grid h-[640px] grid-cols-1 items-start gap-4 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] sm:grid-cols-2 lg:grid-cols-3">
          <MarqueeColumn items={columns[0]} duration="42s" />
          <MarqueeColumn
            items={columns[1]}
            reverse
            duration="48s"
            className="hidden sm:block"
          />
          <MarqueeColumn
            items={columns[2]}
            duration="45s"
            className="hidden lg:block"
          />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#050816] to-transparent sm:w-16"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#050816] to-transparent sm:w-16"
          />
        </div>
      </div>

      <style>{`
        @keyframes testimonial-scroll-up {
          from { transform: translateY(0); }
          to { transform: translateY(calc(-50% - 0.5rem)); }
        }
        .testimonial-marquee-column {
          animation-name: testimonial-scroll-up;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        .testimonial-marquee:hover .testimonial-marquee-column {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .testimonial-marquee-column { animation: none; }
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;
