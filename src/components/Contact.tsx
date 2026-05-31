import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const XIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramLogo = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 64 64"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
        <stop offset="0%" stopColor="#fdf497" />
        <stop offset="5%" stopColor="#fdf497" />
        <stop offset="45%" stopColor="#fd5949" />
        <stop offset="60%" stopColor="#d6249f" />
        <stop offset="90%" stopColor="#285AEB" />
      </radialGradient>
    </defs>
    <rect width="64" height="64" rx="14" fill="url(#igGrad)" />
    <rect
      x="12"
      y="12"
      width="40"
      height="40"
      rx="10"
      fill="none"
      stroke="#fff"
      strokeWidth="4"
    />
    <circle
      cx="32"
      cy="32"
      r="9"
      fill="none"
      stroke="#fff"
      strokeWidth="4"
    />
    <circle cx="45.5" cy="18.5" r="2.5" fill="#fff" />
  </svg>
);

const CHANNELS = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    tagline: "Join the party.",
    cta: "CONNECT",
    href: "https://www.linkedin.com/in/saurav-mishra-965499241/",
    color: "#0A66C2",
    bg: "rgba(10, 102, 194, 0.12)",
  },
  {
    icon: Mail,
    label: "Email",
    tagline: "Send a raven.",
    cta: "MESSAGE",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=saurav24242424@gmail.com",
    color: "#EA4335",
    bg: "rgba(234, 67, 53, 0.12)",
  },
  {
    icon: XIcon,
    label: "X",
    tagline: "Follow the thread.",
    cta: "FOLLOW",
    href: "https://x.com/sauravmishra24",
    color: "#000000",
    iconColor: "#ffffff",
    bg: "#000000",
  },
  {
    icon: InstagramLogo,
    label: "Instagram",
    tagline: "Building in public.",
    cta: "FOLLOW",
    href: "https://www.instagram.com/saurav.mi/",
    color: "#dc2743",
    bg: "transparent",
  },
  {
    icon: Github,
    label: "GitHub",
    tagline: "See the code.",
    cta: "EXPLORE",
    href: "https://github.com/sauravney",
    color: "#181717",
    bg: "rgba(24, 23, 23, 0.08)",
  },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative px-4 sm:px-6 md:px-12 py-16 sm:py-24 md:py-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom, #f5ede0 0%, #f1e6d2 50%, #efe2cb 100%)",
      }}
    >
      {/* Soft ambient warmth */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[400px] rounded-full bg-[#ff7a3d]/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[300px] rounded-full bg-amber-300/15 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <AnimatedSection className="text-center mb-12 sm:mb-16">
          <p className="font-mono text-[10px] sm:text-xs tracking-[0.4em] text-[#c85a20] mb-2 sm:mb-3">
            TREASURE FOUND
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-extrabold tracking-tight text-[#1f2a20] mb-3">
            Let's Connect
          </h2>
          <p className="text-[#5a4a38] text-sm sm:text-base">
            take what you need, adventurer.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 max-w-6xl mx-auto">
          {CHANNELS.map((ch) => {
            const Icon = ch.icon;
            return (
              <AnimatedSection key={ch.label} animation="slideUp">
                <a
                  href={ch.href}
                  target={ch.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    ch.href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  className="group relative block h-full rounded-2xl border border-black/5 bg-white p-5 sm:p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
                >
                  <div
                    className={
                      (ch.bg === "transparent"
                        ? "w-14 h-14 sm:w-16 sm:h-16 "
                        : "w-12 h-12 sm:w-14 sm:h-14 ") +
                      "rounded-xl flex items-center justify-center mb-4 overflow-hidden transition-transform group-hover:scale-110"
                    }
                    style={{ background: ch.bg }}
                  >
                    <Icon
                      className={
                        ch.bg === "transparent"
                          ? "w-full h-full"
                          : "w-6 h-6 sm:w-7 sm:h-7"
                      }
                      style={{ color: ("iconColor" in ch ? ch.iconColor : ch.color) as string }}
                    />
                  </div>

                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#1f2a20] mb-1">
                    {ch.label}
                  </h3>
                  <p className="text-[#6b5a44] text-xs sm:text-sm mb-5 leading-snug">
                    {ch.tagline}
                  </p>

                  <span
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-widest"
                    style={{ color: ch.color }}
                  >
                    {ch.cta}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </AnimatedSection>
            );
          })}
        </div>

        <AnimatedSection delay={300} className="mt-16 text-center">
          <p className="font-mono text-xs tracking-[0.3em] text-[#8a7a5f]">
            the adventure never ends.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Contact;
