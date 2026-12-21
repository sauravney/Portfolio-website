import { Briefcase, Calendar, MapPin, Sparkles } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const experiences = [
  {
    id: 1,
    company: "FlatX (YC)",
    location: "Bengaluru, India",
    position: "Founding Software Engineer",
    duration: "Sep 2025 — Present",
    current: true,
    description: [
      "Owned end-to-end engineering of a rental marketplace across 4 production microservices in TypeScript",
      "Built a CRM & ops platform (Next.js, Prisma, Redis/Bull, Azure Queues) syncing leads across services",
      "Automated ops workflows with GoHighLevel webhooks, WhatsApp chat views and visit scheduling in the CRM",
      "Built a listing ingestion pipeline and owner claim-link flow to onboard landlords and grow listing supply",
      "Built semantic search with Azure OpenAI embeddings and pgvector, plus a Razorpay subscription paywall",
      "Instrumented Mixpanel event tracking across web and backend; synced per-user analytics into the CRM for sales",
      "Secured the platform with RBAC, OTP limits; built Docker CI/CD for zero-touch deploys on AWS and Azure",
    ],
    technologies: [
      "TypeScript",
      "Next.js",
      "Prisma",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "Azure OpenAI",
      "Razorpay",
      "Mixpanel",
      "Docker",
      "AWS",
      "Azure",
    ],
  },
  {
    id: 2,
    company: "FlatX (YC)",
    location: "Bengaluru, India",
    position: "Software Developer Intern",
    duration: "Apr 2025 — Aug 2025",
    current: false,
    description: [
      "Built core flows in Next.js, React and TanStack Query: Firebase/OTP login, profiles, saved filters",
      "Developed REST APIs in Node.js/Express and PostgreSQL for search, favourites and listing media uploads",
      "Integrated Razorpay subscriptions end to end: order creation, payment verification and admin APIs",
      "Wrote a data-ingestion pipeline (Node.js, Playwright) to validate, de-duplicate and publish listings",
    ],
    technologies: [
      "Next.js",
      "React",
      "TanStack Query",
      "Firebase",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Razorpay",
      "Playwright",
    ],
  },
  {
    id: 3,
    company: "Edusession",
    location: "Bengaluru, India",
    position: "Full Stack Developer Intern",
    duration: "Feb 2025 — Apr 2025",
    current: false,
    description: [
      "Built a paid 1:1 learning platform that matches students with teachers based on their preferences",
      "Developed React interfaces and Node.js REST APIs for teacher discovery, session booking and payments",
    ],
    technologies: ["React", "Node.js", "REST APIs"],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative px-4 sm:px-6 md:px-12 py-16 sm:py-24 md:py-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom, #1c130a 0%, #211610 45%, #1a1108 100%)",
      }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-0 w-[420px] h-[420px] rounded-full bg-[#ff7a3d]/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-[420px] h-[420px] rounded-full bg-amber-500/8 blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Heading */}
        <AnimatedSection className="mb-8 sm:mb-12">
          <p className="font-mono text-[10px] sm:text-xs tracking-[0.4em] text-[#ff7a3d] mb-2 sm:mb-3">
            EXPERIENCE
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-extrabold tracking-tight text-white">
            Quest Log
          </h2>
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical spine */}
          <div
            className="absolute left-4 sm:left-6 top-3 bottom-3 w-px bg-gradient-to-b from-[#ff7a3d]/60 via-[#ff7a3d]/20 to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-10 sm:space-y-12">
            {experiences.map((exp) => (
              <AnimatedSection key={exp.id} animation="slideUp">
                <div className="relative pl-12 sm:pl-16">
                  {/* Node */}
                  <div
                    className="absolute left-0 top-4 w-8 sm:w-12 h-8 sm:h-12 rounded-full flex items-center justify-center border-2 border-[#ff7a3d]/60"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 30%, #2a1d14 0%, #1a1210 60%, #0f0a08 100%)",
                      boxShadow:
                        "inset 0 0 12px rgba(255,122,61,0.25), 0 4px 14px rgba(0,0,0,0.4)",
                    }}
                  >
                    <Briefcase className="h-4 w-4 sm:h-5 sm:w-5 text-[#ff7a3d]" />
                  </div>

                  {/* Card */}
                  <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-5 sm:p-7 md:p-8 hover:border-[#ff7a3d]/40 transition-colors group">
                    {/* Active ribbon */}
                    {exp.current && (
                      <span className="absolute -top-3 right-5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#ff7a3d] text-[10px] font-mono font-bold tracking-widest text-black">
                        <Sparkles className="h-3 w-3" />
                        ACTIVE QUEST
                      </span>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                      <div>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-tight">
                          {exp.company}
                        </h3>
                        <p className="text-[#ff7a3d] font-medium mt-1">
                          {exp.position}
                        </p>
                      </div>
                      <div className="flex flex-col sm:items-end gap-1 shrink-0">
                        <div className="inline-flex items-center gap-1.5 text-white/60 text-xs font-mono tracking-wider">
                          <Calendar className="h-3.5 w-3.5" />
                          {exp.duration}
                        </div>
                        <div className="inline-flex items-center gap-1.5 text-white/50 text-xs font-mono tracking-wider">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-2.5 mb-6">
                      {exp.description.map((item, i) => (
                        <li
                          key={i}
                          className="flex gap-3 text-white/75 text-sm sm:text-base leading-relaxed"
                        >
                          <span className="text-[#ff7a3d] mt-1.5 shrink-0">
                            ▸
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/80 text-xs hover:border-[#ff7a3d]/50 hover:text-white hover:bg-[#ff7a3d]/5 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
