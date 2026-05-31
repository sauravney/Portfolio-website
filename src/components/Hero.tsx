import { useMemo } from "react";

const Hero = () => {
  const stars = useMemo(
    () =>
      Array.from({ length: 110 }).map(() => ({
        top: Math.random() * 70,
        left: Math.random() * 100,
        size: Math.random() * 1.6 + 0.4,
        opacity: Math.random() * 0.6 + 0.2,
        delay: Math.random() * 4,
        duration: Math.random() * 3 + 2,
      })),
    []
  );

  const fireflies = useMemo(
    () =>
      Array.from({ length: 14 }).map(() => ({
        top: Math.random() * 35 + 55,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: Math.random() * 4 + 4,
      })),
    []
  );

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
      style={{
        background:
          "linear-gradient(to bottom, #070a16 0%, #0e1426 40%, #1a1626 70%, #1a1108 100%)",
      }}
    >
      {/* Stars */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {stars.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              opacity: s.opacity,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Moon */}
      <div
        className="absolute top-[8%] right-[10%] pointer-events-none"
        aria-hidden="true"
      >
        <div className="relative">
          <div className="absolute inset-0 w-20 h-20 rounded-full bg-[#fef3c7]/20 blur-2xl scale-[2.5]" />
          <div className="absolute inset-0 w-20 h-20 rounded-full bg-[#fef3c7]/30 blur-xl scale-[1.6]" />
          <div
            className="relative w-20 h-20 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 35% 35%, #fffbe8 0%, #fef3c7 50%, #e8d78a 100%)",
              boxShadow: "0 0 40px rgba(254, 243, 199, 0.4)",
            }}
          />
        </div>
      </div>

      {/* Horizon haze — warm glow + mist sitting on the ridgeline */}
      <div
        className="absolute inset-x-0 bottom-0 h-[40vh] pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(to top, rgba(255,138,76,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Hills (layered SVG) */}
      <div
        className="absolute inset-x-0 bottom-0 pointer-events-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 500"
          preserveAspectRatio="none"
          className="w-full h-[55vh] min-h-[360px]"
        >
          {/* Back ridge */}
          <path
            d="M0,320 C180,260 360,300 540,280 C720,260 900,310 1080,290 C1260,270 1380,300 1440,290 L1440,500 L0,500 Z"
            fill="#1f3027"
            opacity="0.75"
          />
          {/* Mid ridge */}
          <path
            d="M0,360 C200,310 400,350 600,340 C800,330 1000,370 1200,355 C1320,345 1400,360 1440,355 L1440,500 L0,500 Z"
            fill="#15241d"
          />
          {/* Front ridge */}
          <path
            d="M0,410 C160,380 340,400 520,395 C720,390 920,415 1140,405 C1280,400 1380,410 1440,405 L1440,500 L0,500 Z"
            fill="#0c1814"
          />
        </svg>
      </div>

      {/* Fireflies */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {fireflies.map((f, i) => (
          <span
            key={i}
            className="absolute w-1 h-1 rounded-full bg-amber-300 animate-firefly"
            style={{
              top: `${f.top}%`,
              left: `${f.left}%`,
              boxShadow: "0 0 6px 1px rgba(253, 224, 71, 0.8)",
              animationDelay: `${f.delay}s`,
              animationDuration: `${f.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Campfire */}
      <div
        className="absolute bottom-[6%] left-1/2 -translate-x-1/2 pointer-events-none"
        aria-hidden="true"
      >
        <div className="relative flex flex-col items-center">
          {/* Ground glow */}
          <div className="absolute bottom-0 w-64 h-24 rounded-full bg-orange-500/25 blur-3xl" />
          <div className="absolute bottom-0 w-40 h-16 rounded-full bg-orange-400/40 blur-2xl" />

          {/* Flame */}
          <svg width="48" height="64" viewBox="0 0 48 64" className="relative">
            <defs>
              <radialGradient id="flameGrad" cx="50%" cy="70%" r="60%">
                <stop offset="0%" stopColor="#fff4c2" />
                <stop offset="35%" stopColor="#fbbf24" />
                <stop offset="70%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#b91c1c" />
              </radialGradient>
            </defs>
            <path
              d="M24 4 C18 18, 10 26, 10 40 C10 52, 17 60, 24 60 C31 60, 38 52, 38 40 C38 30, 32 24, 28 14 C27 20, 26 22, 24 24 C23 18, 24 10, 24 4 Z"
              fill="url(#flameGrad)"
              className="animate-flicker origin-bottom"
            />
          </svg>

          {/* Logs */}
          <div className="relative -mt-1 flex items-center">
            <div className="w-16 h-2 rounded-full bg-[#3a2618] -rotate-[8deg] -mr-3" />
            <div className="w-16 h-2 rounded-full bg-[#2a1a10] rotate-[8deg]" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 -mt-28 sm:-mt-40 md:-mt-56">
        <p className="font-mono text-[10px] md:text-xs tracking-[0.4em] text-white/50 mb-4 sm:mb-6 md:mb-8 animate-fadeIn">
          A NEW QUEST BEGINS
        </p>

        <h1 className="font-display font-extrabold tracking-tight leading-[0.95] text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] animate-slideUp">
          <span
            className="block text-[#ff7a3d]"
            style={{ textShadow: "0 0 60px rgba(255, 122, 61, 0.45)" }}
          >
            Saurav
          </span>
          <span
            className="block text-white"
            style={{ textShadow: "0 0 40px rgba(255, 255, 255, 0.2)" }}
          >
            Mishra
          </span>
        </h1>
      </div>

      {/* Scroll hint */}
      <a
        href="#projects"
        className="absolute bottom-[22%] sm:bottom-[26%] md:bottom-[28%] left-1/2 -translate-x-1/2 z-10 group"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[10px] tracking-[0.4em] text-white/60 group-hover:text-[#ff7a3d] transition-colors">
            VENTURE FORTH
          </span>
          <svg
            width="14"
            height="20"
            viewBox="0 0 14 20"
            fill="none"
            className="animate-bounce-slow text-[#ff7a3d]"
          >
            <path
              d="M7 2 L7 16 M2 11 L7 16 L12 11"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </a>
    </section>
  );
};

export default Hero;
