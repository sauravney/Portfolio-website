import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const menuItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Connect", href: "#contact" },
];

const Header = () => {
  const [visible, setVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.75;
      setVisible(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out",
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-6 pointer-events-none"
      )}
    >
      {/* Desktop pill nav */}
      <nav className="hidden md:flex items-center gap-1 px-2 py-2 rounded-full bg-[#f5ede0]/95 backdrop-blur-md border border-black/5 shadow-lg shadow-black/20">
        {menuItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="px-5 py-2 rounded-full text-sm font-medium text-[#2a1810] hover:bg-[#2a1810]/10 transition-colors"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Mobile pill nav */}
      <div className="md:hidden">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f5ede0]/95 backdrop-blur-md border border-black/5 shadow-lg"
        >
          <div className="w-5 flex flex-col gap-1">
            <span
              className={cn(
                "block h-0.5 bg-[#2a1810] transition-transform",
                mobileMenuOpen ? "translate-y-1.5 rotate-45" : ""
              )}
            />
            <span
              className={cn(
                "block h-0.5 bg-[#2a1810] transition-opacity",
                mobileMenuOpen ? "opacity-0" : "opacity-100"
              )}
            />
            <span
              className={cn(
                "block h-0.5 bg-[#2a1810] transition-transform",
                mobileMenuOpen ? "-translate-y-1.5 -rotate-45" : ""
              )}
            />
          </div>
          <span className="text-sm font-medium text-[#2a1810]">Menu</span>
        </button>

        {mobileMenuOpen && (
          <nav className="absolute top-full mt-2 left-1/2 -translate-x-1/2 min-w-[200px] rounded-2xl bg-[#f5ede0]/95 backdrop-blur-md border border-black/5 shadow-lg p-2">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-sm font-medium text-[#2a1810] hover:bg-[#2a1810]/10 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
