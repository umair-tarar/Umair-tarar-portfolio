import { SiteLayout } from "@/components/layout/site-layout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Download, Phone, Mail, MapPin } from "lucide-react";

const hardSkills = [
  "Social Media Marketing",
  "Local SEO & Google Business Profile",
  "Meta Ads",
  "SEO & Off-Page SEO",
  "WordPress",
  "Email Marketing",
  "YouTube Optimization",
  "Lead Generation",
];

const softSkills = [
  "Time Management",
  "Problem Solving",
  "Creativity",
  "Growth Mindset",
  "Communication Skills",
  "Critical Thinking",
  "Team Collaboration",
  "Client Relationship Management",
  "Leadership Potential",
];

const languages = ["English", "Urdu", "Punjabi"];

const educationHistory = [
  {
    title: "Master in Computer Science (MCS)",
    institution: "University of the Punjab, Lahore",
    year: "September 2022 – February 2024",
  },
  {
    title: "Bachelor of Computer Science",
    institution: "Riphah International University, Faisalabad",
    year: "Completed 2022",
  },
  {
    title: "Pre-Engineering",
    institution: "Student’s Inn College of Science",
    year: "Completed 2018",
  },
  {
    title: "Matric (Science)",
    institution: "The Scholars Model High School",
    year: "Completed 2016",
  },
];

function HardSkillsSection({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-white/10 bg-white/5 p-5",
        className,
      )}
    >
      <h2 className="mb-3 text-base md:text-lg font-semibold tracking-wide text-foreground/80">
        Hard Skills
      </h2>
      <ul className="space-y-2 text-sm text-foreground/70">
        {hardSkills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}

function SoftSkillsSection({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-white/10 bg-white/5 p-5",
        className,
      )}
    >
      <h2 className="mb-3 text-base md:text-lg font-semibold tracking-wide text-foreground/80">
        Soft Skills
      </h2>
      <ul className="space-y-2 text-sm text-foreground/70">
        {softSkills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}

function LanguagesSection({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-white/10 bg-white/5 p-5",
        className,
      )}
    >
      <h2 className="mb-3 text-base md:text-lg font-semibold tracking-wide text-foreground/80">
        Languages
      </h2>
      <ul className="space-y-2 text-sm text-foreground/70">
        {languages.map((language) => (
          <li key={language}>{language}</li>
        ))}
      </ul>
    </section>
  );
}

function EducationSection({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-white/10 bg-white/5 p-5",
        className,
      )}
    >
      <h2 className="mb-3 text-base md:text-lg font-semibold tracking-wide text-foreground/80">
        Education
      </h2>
      <ul className="space-y-3 text-sm text-foreground/70">
        {educationHistory.map((entry) => (
          <li key={entry.title}>
            <p className="font-semibold text-foreground">{entry.title}</p>
            <p>{entry.institution}</p>
            <p className="text-foreground/60">{entry.year}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Resume() {
  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-12">
          <header className="mb-10 border-b border-white/10 pb-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-4xl font-semibold sm:text-5xl">
                  Muhammad Umair Tarar
                </h1>
                <p className="mt-2 text-base sm:text-lg text-foreground/70">
                  Digital Media Marketing Specialist | Social Media Marketing | Local SEO
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-foreground/80">
                  <a
                    href="tel:+923116302186"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1"
                  >
                    <Phone className="h-4 w-4" /> +92 311 6302186
                  </a>
                  <a
                    href="tel:+923460202186"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1"
                  >
                    <Phone className="h-4 w-4" /> +92 346 0202186
                  </a>
                  <a
                    href="mailto:tararu810@gmail.com"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1"
                  >
                    <Mail className="h-4 w-4" /> tararu810@gmail.com
                  </a>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                    <MapPin className="h-4 w-4" /> Faisalabad, Pakistan
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <Button asChild className="w-full sm:w-auto">
                  <a href="/Social%20Media%20Resume.pdf" download="Muhammad_Umair_Tarar_CV.pdf">
                    <Download /> Download PDF
                  </a>
                </Button>
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <aside className="hidden space-y-6 md:col-span-1 md:block">
              <HardSkillsSection />
              <SoftSkillsSection />
              <LanguagesSection />
              <EducationSection />
            </aside>

            <main className="space-y-8 md:col-span-2">
              <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h2 className="mb-4 text-lg md:text-xl font-semibold">
                  Profile
                </h2>
                <div className="space-y-4 text-sm leading-6 text-foreground/70">
                  <p>
                    Digital media and social media marketing specialist with
                    4+ years of experience across social media marketing, local
                    SEO, lead generation and business development. Currently
                    Digital Marketing Executive at Cebrix Marketing (remote),
                    promoted from Social Media Marketing Specialist.
                  </p>
                  <p>
                    Skilled in Google Business Profile and local SEO, Meta Ads,
                    content strategy, WordPress, on-page and off-page SEO, and
                    performance reporting. Focused on turning online visibility
                    into enquiries, calls and qualified leads for local and
                    service-based businesses.
                  </p>
                </div>
              </section>

              <EducationSection className="md:hidden" />
              <HardSkillsSection className="md:hidden" />
              <SoftSkillsSection className="md:hidden" />
              <LanguagesSection className="md:hidden" />

              <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h2 className="mb-5 text-lg md:text-xl font-semibold">
                  Work Experience
                </h2>
                <div className="space-y-8">
                  <article>
                    <header className="flex flex-wrap items-baseline gap-2">
                      <h3 className="text-base md:text-lg font-semibold">Cebrix Marketing</h3>
                      <span className="text-xs text-foreground/60">August 2022 – Present</span>
                    </header>
                    <p className="mt-1 text-sm text-foreground/80">Digital Marketing Executive (October 2025 – Present) · Social Media Marketing Specialist (August 2022 – October 2025) — Lahore, Pakistan (Remote)</p>
                    <ul className="mt-3 list-inside list-disc marker:text-primary text-sm text-foreground/70">
                      <li>Promoted to Digital Marketing Executive after more than three years as Social Media Marketing Specialist.</li>
                      <li>Enhance brand visibility and engagement across digital platforms through strategies designed to attract the right audience and convert attention into enquiries.</li>
                      <li>Manage social media marketing, SEO campaigns and WordPress website projects for clients.</li>
                      <li>Support client acquisition and growth strategies and collaborate with teams on data-driven marketing plans.</li>
                    </ul>
                  </article>

                  <article>
                    <header className="flex flex-wrap items-baseline gap-2">
                      <h3 className="text-base md:text-lg font-semibold">TECH-HUB Systems (PVT) Limited</h3>
                      <span className="text-xs text-foreground/60">August 2025 – April 2026</span>
                    </header>
                    <p className="mt-1 text-sm text-foreground/80">Digital Media Specialist — Faisalabad, Pakistan (On-site)</p>
                    <ul className="mt-3 list-inside list-disc marker:text-primary text-sm text-foreground/70">
                      <li>Strengthened the brand&apos;s digital presence through innovative strategies and impactful campaigns.</li>
                      <li>Executed digital growth strategies, managed social media platforms and supported SEO campaigns, including on-page SEO.</li>
                      <li>Created engaging content and applied marketing tools to improve audience reach and engagement.</li>
                    </ul>
                  </article>

                  <article>
                    <header className="flex flex-wrap items-baseline gap-2">
                      <h3 className="text-base md:text-lg font-semibold">DEP LLC</h3>
                      <span className="text-xs text-foreground/60">March 2025 – May 2025</span>
                    </header>
                    <p className="mt-1 text-sm text-foreground/80">Social Media Marketing Intern — Lahore, Pakistan (On-site)</p>
                    <ul className="mt-3 list-inside list-disc marker:text-primary text-sm text-foreground/70">
                      <li>Supported the digital marketing team in enhancing the brand&apos;s online presence.</li>
                      <li>Assisted in planning, creating and managing engaging social media content.</li>
                    </ul>
                  </article>

                  <article>
                    <header className="flex flex-wrap items-baseline gap-2">
                      <h3 className="text-base md:text-lg font-semibold">Arfa Technologies</h3>
                      <span className="text-xs text-foreground/60">January 2025 – April 2025</span>
                    </header>
                    <p className="mt-1 text-sm text-foreground/80">Business Development Executive — Lahore, Pakistan (On-site)</p>
                    <ul className="mt-3 list-inside list-disc marker:text-primary text-sm text-foreground/70">
                      <li>Generated quality leads and worked to secure projects for IT and digital services, including SEO, social media marketing, graphic designing and web development.</li>
                      <li>Used targeted outreach and email marketing to build a project pipeline and strengthen client relationships.</li>
                    </ul>
                  </article>

                  <article>
                    <header className="flex flex-wrap items-baseline gap-2">
                      <h3 className="text-base md:text-lg font-semibold">MF Bzone Group of Companies — QuickBid Estimating</h3>
                      <span className="text-xs text-foreground/60">July 2024 – January 2025</span>
                    </header>
                    <p className="mt-1 text-sm text-foreground/80">Business Development Executive</p>
                    <ul className="mt-3 list-inside list-disc marker:text-primary text-sm text-foreground/70">
                      <li>Assigned to QuickBid Estimating, generating quality leads and securing projects in construction estimation services.</li>
                      <li>Developed targeting strategies, optimised outreach campaigns and improved conversion rates.</li>
                      <li>Worked with estimation tools including PlanSwift and On-Screen Takeoff.</li>
                    </ul>
                  </article>

                  <article>
                    <header className="flex flex-wrap items-baseline gap-2">
                      <h3 className="text-base md:text-lg font-semibold">Surblund International Company</h3>
                      <span className="text-xs text-foreground/60">March 2023 – June 2024</span>
                    </header>
                    <p className="mt-1 text-sm text-foreground/80">Lead Generation Specialist</p>
                    <ul className="mt-3 list-inside list-disc marker:text-primary text-sm text-foreground/70">
                      <li>Generated leads for architecture projects through targeted outreach and campaign optimisation.</li>
                      <li>Designed and implemented targeting strategies to reach relevant prospects and improve conversion rates.</li>
                    </ul>
                  </article>

                  <article>
                    <header className="flex flex-wrap items-baseline gap-2">
                      <h3 className="text-base md:text-lg font-semibold">Pakistan Software Export Board (PSEB)</h3>
                      <span className="text-xs text-foreground/60">30 October 2025 – 31 March 2026</span>
                    </header>
                    <p className="mt-1 text-sm text-foreground/80">Digital Media Marketing Intern</p>
                    <ul className="mt-3 list-inside list-disc marker:text-primary text-sm text-foreground/70">
                      <li>Completed a Digital Media Marketing internship with hands-on work in SEO, social media marketing, content creation, lead generation and digital advertising.</li>
                      <li>Worked on real-world marketing projects using a variety of digital marketing tools, developing practical skills in online branding, audience engagement and campaign execution.</li>
                    </ul>
                  </article>
                </div>
              </section>
            </main>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
