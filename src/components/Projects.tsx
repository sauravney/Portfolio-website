import AnimatedSection from "./AnimatedSection";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  const projects = [
    {
      title: "Hivemind",
      description:
        "Run a company of AI employees. A Slack-like workspace where AI employees sit in an org chart, from a CEO down to specialists. @mention them in channels and DMs and each replies as themselves, with their own role, playbook, tools and memory. Risky actions wait for your approval, and answers cite your uploaded documents through hybrid search.",
      imageSrc: "/Hivemind.png",
      tags: [
        "Next.js",
        "Express",
        "LangGraph",
        "PostgreSQL",
        "Qdrant",
        "Redis",
        "BullMQ",
        "AWS",
      ],
      repoUrl: "https://github.com/sauravney/Hivemind",
    },
    {
      title: "Glimpse",
      description:
        "Explain anything on screen. A Chrome extension that lets you select text or snip any area of a page, such as an image, chart or code, and streams back an explanation, a simpler version, a translation into 18 languages or a summary, right where you're reading.",
      imageSrc: "/Glimpse.png",
      tags: ["TypeScript", "React", "Chrome MV3", "Fastify", "OpenRouter", "Claude", "Redis"],
      liveUrl: "https://www.loom.com/share/9b687b874c8645ec8dbbfc22be9fe8b5",
      liveLabel: "Watch Demo",
      repoUrl: "https://github.com/sauravney/Glimpse",
    },
    {
      title: "AI Course Generator",
      description:
        "It is an AI-powered platform that dynamically generates educational courses based on user preferences. It leverages modern web technologies and AI tools to provide an interactive learning experience.",
      imageSrc: "/ai-course-generator.png",
      tags: ["Nextjs", "Gemini API", "Tailwind CSS", "Clerk", "PostgreSQL"],
      liveUrl: "https://edvance-blush.vercel.app/",
      repoUrl: "https://github.com/sauravney/ai-local",
    },
    // Hidden for now; uncomment to show again.
    // {
    //   title: "TravelNote",
    //   description:
    //     "It allows users to track their travel experiences around the world and never miss documenting memorable moments.",
    //   imageSrc: "/TravelNote.png",
    //   tags: ["React", "Leaflet", "MongoDB", "Bootstrap"],
    //   liveUrl: "https://saurav-travel.netlify.app/",
    //   repoUrl: "https://github.com/sauravney/TravelNote",
    // },
    // {
    //   title: "BlogNation",
    //   description:
    //     "Built a server-side rendered comprehensive web application enabling users to post, view and comment on blogs seamlessly.",
    //   imageSrc: "/Blognation.png",
    //   tags: ["EJS", "NodeJs", "MongoDB", "Express"],
    //   liveUrl: "#",
    //   repoUrl: "https://github.com/sauravney/BlogNation",
    // },
  ];

  return (
    <section
      id="projects"
      className="section-padding px-6 md:px-12 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom, #1a1108 0%, #211610 45%, #1c130a 100%)",
      }}
    >
      {/* Ambient torch glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-0 w-[420px] h-[420px] rounded-full bg-[#ff7a3d]/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-[420px] h-[420px] rounded-full bg-[#ff7a3d]/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-amber-500/5 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="font-mono text-[10px] sm:text-xs tracking-[0.4em] text-[#ff7a3d] mb-4">
            QUEST LOG
          </p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-white">
            Projects
          </h2>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            A selection of projects that showcase my skills and approach to
            design and development. Each project represents a unique challenge
            and solution.
          </p>
        </AnimatedSection>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <AnimatedSection key={project.title} animation="fadeIn">
              <ProjectCard {...project} reverse={index % 2 !== 0} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
