import AnimatedSection from "./AnimatedSection";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  const projects = [
    {
      title: "AI Course Generator",
      description:
        "It is an AI-powered platform that dynamically generates educational courses based on user preferences. It leverages modern web technologies and AI tools to provide an interactive learning experience.",
      imageSrc: "/ai-course-generator.png",
      tags: ["Nextjs", "Gemini API", "Tailwind CSS", "Clerk", "PostgreSQL"],
      liveUrl: "https://edvance-blush.vercel.app/",
      repoUrl: "https://github.com/sauravney/ai-local",
    },
    {
      title: "TravelNote",
      description:
        "It allows users to track their travel experiences around the world and never miss documenting memorable moments.",
      imageSrc: "/TravelNote.png",
      tags: ["React", "Leaflet", "MongoDB", "Bootstrap"],
      liveUrl: "https://saurav-travel.netlify.app/",
      repoUrl: "https://github.com/sauravney/TravelNote",
    },
    {
      title: "BlogNation",
      description:
        "Built a server-side rendered comprehensive web application enabling users to post, view and comment on blogs seamlessly.",
      imageSrc: "/Blognation.png",
      tags: ["EJS", "NodeJs", "MongoDB", "Express"],
      liveUrl: "#",
      repoUrl: "https://github.com/sauravney/BlogNation",
    },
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
