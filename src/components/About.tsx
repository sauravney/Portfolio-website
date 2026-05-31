import { useEffect, useRef } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Twitter,
  Instagram,
  FileText,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const PhotoCard = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, px: 0, py: 0, active: false });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const maskCanvas = document.createElement("canvas");
    const img = new Image();
    img.src = "/saurav2.0.png";

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      canvas.width = maskCanvas.width = w;
      canvas.height = maskCanvas.height = h;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Auto-sweep timing: idle for a gap, then a brush sweeps across on its own.
    const GAP = 4000; // ms of stillness between sweeps
    const SWEEP = 2600; // ms the sweep itself takes
    const CYCLE = GAP + SWEEP;
    const start = performance.now();
    const autoPrev = { x: 0, y: 0, has: false };

    // Paints one soft brush dab into the mask at (sx, sy).
    const dab = (mctx: CanvasRenderingContext2D, sx: number, sy: number) => {
      const r = 90;
      const grad = mctx.createRadialGradient(sx, sy, 0, sx, sy, r);
      grad.addColorStop(0, "rgba(0,0,0,0.55)");
      grad.addColorStop(0.4, "rgba(0,0,0,0.3)");
      grad.addColorStop(0.75, "rgba(0,0,0,0.1)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      mctx.fillStyle = grad;
      mctx.fillRect(sx - r, sy - r, r * 2, r * 2);
    };

    let raf = 0;
    const render = () => {
      const ctx = canvas.getContext("2d");
      const mctx = maskCanvas.getContext("2d");
      if (!ctx || !mctx) {
        raf = requestAnimationFrame(render);
        return;
      }
      const w = canvas.width;
      const h = canvas.height;

      // Slowly fade the existing mask (brush strokes drying out)
      mctx.globalCompositeOperation = "destination-out";
      mctx.fillStyle = "rgba(0,0,0,0.015)";
      mctx.fillRect(0, 0, w, h);

      // Paint brush along the path between previous and current mouse position
      if (mouseRef.current.active) {
        autoPrev.has = false; // hand control to the real cursor
        mctx.globalCompositeOperation = "source-over";
        const { x, y, px, py } = mouseRef.current;
        const steps = Math.max(
          1,
          Math.ceil(Math.hypot(x - px, y - py) / 4)
        );
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          dab(mctx, px + (x - px) * t, py + (y - py) * t);
        }
        mouseRef.current.px = x;
        mouseRef.current.py = y;
      } else {
        // Automatic sweep on a timed cycle when the cursor isn't active.
        const phase = ((performance.now() - start) % CYCLE) - GAP;
        if (phase >= 0) {
          const p = phase / SWEEP; // 0 → 1 across the sweep
          // Diagonal path with a gentle wave, kept inside the frame.
          const ax = (0.15 + 0.7 * p) * w;
          const ay = (0.2 + 0.6 * p + 0.12 * Math.sin(p * Math.PI * 3)) * h;
          mctx.globalCompositeOperation = "source-over";
          if (autoPrev.has) {
            const steps = Math.max(
              1,
              Math.ceil(Math.hypot(ax - autoPrev.x, ay - autoPrev.y) / 4)
            );
            for (let i = 0; i <= steps; i++) {
              const t = i / steps;
              dab(
                mctx,
                autoPrev.x + (ax - autoPrev.x) * t,
                autoPrev.y + (ay - autoPrev.y) * t
              );
            }
          } else {
            dab(mctx, ax, ay);
          }
          autoPrev.x = ax;
          autoPrev.y = ay;
          autoPrev.has = true;
        } else {
          autoPrev.has = false; // reset between sweeps
        }
      }

      // Draw second image clipped by mask
      ctx.clearRect(0, 0, w, h);
      if (img.complete && img.naturalWidth > 0) {
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;
        const containerAR = w / h;
        const imageAR = iw / ih;
        let dw = w;
        let dh = h;
        let dx = 0;
        let dy = 0;
        if (imageAR > containerAR) {
          dh = h;
          dw = h * imageAR;
          dx = (w - dw) / 2;
        } else {
          dw = w;
          dh = w / imageAR;
          dy = (h - dh) / 2;
        }
        ctx.drawImage(img, dx, dy, dw, dh);
      }
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(maskCanvas, 0, 0);
      ctx.globalCompositeOperation = "source-over";

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (!mouseRef.current.active) {
      mouseRef.current.px = x;
      mouseRef.current.py = y;
    }
    mouseRef.current.x = x;
    mouseRef.current.y = y;
    mouseRef.current.active = true;
  };

  const handleLeave = () => {
    mouseRef.current.active = false;
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative rounded-2xl overflow-hidden aspect-[4/5] lg:aspect-auto lg:h-full min-h-[380px] sm:min-h-[500px] border border-white/5 cursor-crosshair"
    >
      <img
        src="/saurav1.0.jpg"
        alt="Saurav Mishra"
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
      <div className="absolute top-5 right-5 px-3 py-1.5 rounded-md bg-black/50 backdrop-blur-md border border-white/10 font-mono text-xs tracking-widest text-white z-10">
        Lv. 23
      </div>
    </div>
  );
};

const SKILLS = [
  "React",
  "TypeScript",
  "Next.js",
  "Node.js",
  "Express",
  "Tailwind CSS",
  "MongoDB",
  "PostgreSQL",
  "Prisma",
  "Drizzle",
  "REST APIs",
  "Git",
  "Docker",
  "AWS",
];

const About = () => {
  return (
    <section
      id="about"
      className="relative px-4 sm:px-6 md:px-12 py-16 sm:py-24 md:py-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom, #1a1108 0%, #211610 45%, #1c130a 100%)",
      }}
    >
      {/* Ambient torch glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/3 left-0 w-[420px] h-[420px] rounded-full bg-[#ff7a3d]/10 blur-3xl" />
        <div className="absolute top-1/3 right-0 w-[420px] h-[420px] rounded-full bg-[#ff7a3d]/10 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-amber-500/5 blur-3xl" />
      </div>

      {/* Left torch */}
      <div
        className="absolute top-[32%] left-4 md:left-10 pointer-events-none hidden sm:block"
        aria-hidden="true"
      >
        <div className="relative flex flex-col items-center">
          <div className="absolute inset-0 w-16 h-16 rounded-full bg-orange-500/30 blur-2xl" />
          <svg width="28" height="40" viewBox="0 0 28 40" className="relative">
            <defs>
              <radialGradient id="torchL" cx="50%" cy="70%" r="60%">
                <stop offset="0%" stopColor="#fff4c2" />
                <stop offset="40%" stopColor="#fbbf24" />
                <stop offset="80%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#b91c1c" />
              </radialGradient>
            </defs>
            <path
              d="M14 2 C10 12, 5 18, 5 26 C5 33, 9 38, 14 38 C19 38, 23 33, 23 26 C23 20, 19 16, 17 8 C16 12, 15 14, 14 15 C13 11, 14 6, 14 2 Z"
              fill="url(#torchL)"
              className="animate-flicker origin-bottom"
            />
          </svg>
          <div className="w-2 h-10 bg-gradient-to-b from-[#5c3a1e] to-[#2a1810] rounded-sm" />
        </div>
      </div>

      {/* Right torch */}
      <div
        className="absolute top-[32%] right-4 md:right-10 pointer-events-none hidden sm:block"
        aria-hidden="true"
      >
        <div className="relative flex flex-col items-center">
          <div className="absolute inset-0 w-16 h-16 rounded-full bg-orange-500/30 blur-2xl" />
          <svg width="28" height="40" viewBox="0 0 28 40" className="relative">
            <defs>
              <radialGradient id="torchR" cx="50%" cy="70%" r="60%">
                <stop offset="0%" stopColor="#fff4c2" />
                <stop offset="40%" stopColor="#fbbf24" />
                <stop offset="80%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#b91c1c" />
              </radialGradient>
            </defs>
            <path
              d="M14 2 C10 12, 5 18, 5 26 C5 33, 9 38, 14 38 C19 38, 23 33, 23 26 C23 20, 19 16, 17 8 C16 12, 15 14, 14 15 C13 11, 14 6, 14 2 Z"
              fill="url(#torchR)"
              className="animate-flicker origin-bottom"
              style={{ animationDelay: "0.3s" }}
            />
          </svg>
          <div className="w-2 h-10 bg-gradient-to-b from-[#5c3a1e] to-[#2a1810] rounded-sm" />
        </div>
      </div>

      {/* Hanging vines */}
      <svg
        className="absolute top-0 left-0 h-64 w-40 pointer-events-none opacity-60 hidden md:block"
        viewBox="0 0 160 260"
        aria-hidden="true"
      >
        <path
          d="M20 0 C40 60, 10 120, 40 180 C60 220, 30 250, 50 260"
          stroke="#3d5a32"
          strokeWidth="2"
          fill="none"
        />
        <ellipse cx="38" cy="90" rx="6" ry="3" fill="#4a6b3c" transform="rotate(-30 38 90)" />
        <ellipse cx="26" cy="140" rx="6" ry="3" fill="#4a6b3c" transform="rotate(20 26 140)" />
        <ellipse cx="48" cy="200" rx="6" ry="3" fill="#4a6b3c" transform="rotate(-20 48 200)" />
      </svg>
      <svg
        className="absolute top-0 right-0 h-64 w-40 pointer-events-none opacity-60 hidden md:block"
        viewBox="0 0 160 260"
        aria-hidden="true"
      >
        <path
          d="M140 0 C120 60, 150 120, 120 180 C100 220, 130 250, 110 260"
          stroke="#3d5a32"
          strokeWidth="2"
          fill="none"
        />
        <ellipse cx="122" cy="90" rx="6" ry="3" fill="#4a6b3c" transform="rotate(30 122 90)" />
        <ellipse cx="134" cy="140" rx="6" ry="3" fill="#4a6b3c" transform="rotate(-20 134 140)" />
        <ellipse cx="112" cy="200" rx="6" ry="3" fill="#4a6b3c" transform="rotate(20 112 200)" />
      </svg>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <AnimatedSection className="mb-8 sm:mb-12">
          <p className="font-mono text-[10px] sm:text-xs tracking-[0.4em] text-[#ff7a3d] mb-2 sm:mb-3">
            ABOUT
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-extrabold tracking-tight text-white">
            Character Sheet
          </h2>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {/* LEFT: Photo card with spotlight reveal */}
          <AnimatedSection animation="slideInFromLeft">
            <PhotoCard />
          </AnimatedSection>

          {/* RIGHT: Info panel */}
          <AnimatedSection animation="slideInFromRight">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-5 sm:p-6 md:p-8 h-full flex flex-col">
              {/* Bio */}
              <p className="text-white/80 leading-relaxed mb-6">
                Hi, I'm{" "}
                <span className="font-semibold text-white">Saurav Mishra</span>
                , a developer who loves building{" "}
                <span className="text-[#ff7a3d] font-semibold">
                  products and solving problems
                </span>{" "}
                that can positively impact many people. Working at an{" "}
                <span className="text-[#ff7a3d] font-semibold">
                  early-stage startup
                </span>{" "}
                has taught me to build with a strong focus on business
                requirements and real-world use cases. Beyond tech, I enjoy
                playing and watching football.{"          "}
                <span className="text-[#ff7a3d] font-semibold">
                </span>
              </p>

              <div className="border-t border-white/10 pt-6 mb-6">
                <p className="font-mono text-xs tracking-[0.35em] text-[#ff7a3d] mb-3">
                  SKILLS
                </p>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-white/80 text-xs hover:border-[#ff7a3d]/50 hover:text-white hover:bg-[#ff7a3d]/5 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Connect */}
              <div className="border-t border-white/10 pt-6 mt-auto">
                <p className="font-mono text-xs tracking-[0.35em] text-[#ff7a3d] mb-3">
                  CONNECT
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    {
                      icon: Linkedin,
                      href: "https://www.linkedin.com/in/saurav-mishra-965499241/",
                      label: "LinkedIn",
                    },
                    {
                      icon: Mail,
                      href: "#contact",
                      label: "Email",
                    },
                    {
                      icon: Github,
                      href: "https://github.com/sauravney",
                      label: "GitHub",
                    },
                    {
                      icon: Twitter,
                      href: "#",
                      label: "Twitter",
                    },
                    {
                      icon: Instagram,
                      href: "#",
                      label: "Instagram",
                    },
                  ].map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="w-10 h-10 flex items-center justify-center rounded-md bg-white/5 border border-white/10 text-white/70 hover:text-[#ff7a3d] hover:border-[#ff7a3d]/50 hover:bg-[#ff7a3d]/5 transition-colors"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}

                  <a
                    href="/sauravmishra.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-1 inline-flex items-center gap-2 h-10 px-4 rounded-md bg-[#ff7a3d] hover:bg-[#ff6a2b] text-white text-sm font-medium transition-colors"
                  >
                    <FileText className="h-4 w-4" />
                    Resume
                  </a>
                </div>

                <p className="mt-5 text-center text-white/50 text-sm">
                  Loves building · Loves traveling · Loves a good cup of coffee
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>

      </div>
    </section>
  );
};

export default About;
