import React, { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";

type Project = {
  name: string;
  category: string;
  label: "Client Portfolio" | "Sample Portfolio" | "Website";
  description: string;
  url: string;
  /** Real screenshot, only where we actually have one. */
  image?: string;
  /** Colour theme for the clean preview panel used otherwise. */
  theme: string;
  accent: string;
};

const projects: Project[] = [
  {
    name: "Fatima Tarar",
    category: "AI-Powered LinkedIn Growth",
    label: "Client Portfolio",
    description:
      "Services, experience, banner designs, case studies and recommendations in one link, with a WhatsApp chat button.",
    url: "https://fatima-tarar.vercel.app/",
    image: "/projects/fatima-tarar.webp",
    theme: "from-[#1a0512] via-[#2b0a1e] to-black",
    accent: "text-pink-400",
  },
  {
    name: "Zuriyat Fatima",
    category: "Local SEO Specialist",
    label: "Client Portfolio",
    description:
      "Local SEO services and results presented in one professional link for nearby businesses.",
    url: "https://zuriyat-fatima.netlify.app/",
    theme: "from-[#17102e] via-[#241447] to-black",
    accent: "text-violet-300",
  },
  {
    name: "Ali Hassan",
    category: "Portfolio Website",
    label: "Client Portfolio",
    description:
      "A clean personal portfolio that shows his services and work in one place.",
    url: "https://alihassan-online.netlify.app/",
    theme: "from-[#04182e] via-[#07305c] to-black",
    accent: "text-sky-300",
  },
  {
    name: "Atika Vision",
    category: "Portfolio Website",
    label: "Client Portfolio",
    description:
      "A premium portfolio on her own domain, built together with Ali Hassan.",
    url: "https://atikavision.com/",
    theme: "from-[#0d1f16] via-[#123324] to-black",
    accent: "text-emerald-300",
  },
  {
    name: "Fatima Yousuf",
    category: "Guest Posting & Blogger Outreach",
    label: "Sample Portfolio",
    description:
      "Guest posting services, proof and contact options in one link, with a WhatsApp chat.",
    url: "https://fatima-yousaf-sample-portfolio.vercel.app/",
    theme: "from-[#20060f] via-[#3a0a1d] to-black",
    accent: "text-rose-300",
  },
  {
    name: "Jahanzaib Akmal",
    category: "SaaS Guest Posting",
    label: "Sample Portfolio",
    description:
      "Off-page SEO process, services and his real client review, with no fake proof.",
    url: "https://jahanzaib-akmal-sample-portfolio.vercel.app/",
    theme: "from-[#04201c] via-[#07332d] to-black",
    accent: "text-teal-300",
  },
  {
    name: "Muhammad Wasee",
    category: "Performance Marketer",
    label: "Sample Portfolio",
    description:
      "Ads services for eCommerce brands with animated sections and a small chatbot.",
    url: "https://muhammad-wasee-portfolio.vercel.app/",
    theme: "from-[#1c1204] via-[#33200a] to-black",
    accent: "text-amber-300",
  },
  {
    name: "Zoona Aslam",
    category: "LinkedIn Branding & Banners",
    label: "Sample Portfolio",
    description:
      "Banner designs, services and her real recommendation in one professional link.",
    url: "https://zoona-aslam-sample-portfolio.vercel.app/",
    theme: "from-[#06180c] via-[#0b2e16] to-black",
    accent: "text-green-300",
  },
  {
    name: "PureListVerifier",
    category: "Email Verification SaaS",
    label: "Website",
    description:
      "A live email list verification SaaS I built, with pricing, blog and free trial.",
    url: "https://purelistverifier.com/",
    theme: "from-[#0a1030] via-[#101c52] to-black",
    accent: "text-blue-300",
  },
];

const VISIBLE_FIRST = 4;

const ProjectCard = ({ project }: { project: Project }) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-1.5 hover:border-primary/60 hover:shadow-[0_18px_50px_-18px_rgba(59,130,246,0.55)]">
    <div className="relative aspect-[16/8] w-full overflow-hidden">
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.name} portfolio website preview`}
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br px-6 text-center ${project.theme}`}
          aria-hidden="true"
        >
          <span className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {project.name}
          </span>
          <span
            className={`text-[11px] font-medium uppercase tracking-[0.25em] ${project.accent}`}
          >
            {project.category}
          </span>
          <span className="mt-2 h-px w-14 bg-white/30" />
        </div>
      )}
      <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur">
        {project.label}
      </span>
    </div>

    <div className="flex flex-1 flex-col gap-2 p-6">
      <h3 className="text-xl font-semibold text-foreground">{project.name}</h3>
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-foreground/50">
        {project.category}
      </p>
      <p className="text-sm leading-relaxed text-foreground/70">
        {project.description}
      </p>
      <div className="mt-auto pt-4">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-label={`Visit ${project.name} (${project.label})`}
        >
          Visit
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  </article>
);

export const ProjectsSection = () => {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? projects : projects.slice(0, VISIBLE_FIRST);

  return (
    <section
      id="projects"
      className="relative border-y border-white/10 bg-black/40 py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-white">
            Portfolio
          </span>
          <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
            Recent Projects
          </h2>
          <p className="text-sm text-foreground/70">
            Portfolio websites I have built for clients, plus clearly labelled
            samples. Open any project to see it live.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visible.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-[0_12px_35px_-12px_rgba(59,130,246,0.8)] transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {expanded ? "Show Less" : "More"}
            {expanded ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
