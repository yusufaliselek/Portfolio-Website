import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const Github = FaGithub as unknown as React.FC<{ className?: string }>;
const Linkedin = FaLinkedin as unknown as React.FC<{ className?: string }>;

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (!el) return;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(s.id);
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
      );
      io.observe(el);
      observers.push(io);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNav = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
      >
        <nav
          className={`flex items-center gap-2 rounded-full border transition-all duration-500 ${
            scrolled
              ? "border-white/10 bg-ink-900/70 backdrop-blur-xl shadow-[0_10px_40px_-15px_rgba(16,185,129,0.35)]"
              : "border-white/5 bg-white/[0.02] backdrop-blur-md"
          } px-2 py-2`}
        >
          <button
            onClick={() => handleNav("home")}
            className="group flex items-center gap-2 rounded-full px-3 py-2 text-sm font-display font-semibold tracking-tight text-white"
            aria-label="Home"
          >
            <span className="relative flex h-7 w-7 items-center justify-center">
              <img
                src="/favicon.svg"
                alt="Yusuf Ali Selek"
                className="h-7 w-7 rounded-lg transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"
              />
              <span className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-br from-brand-fuchsia via-brand-cyan to-brand-blue opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-70" />
            </span>
            <span className="hidden sm:block">Yusuf Ali</span>
          </button>

          <div className="hidden md:flex items-center gap-1 px-1">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => handleNav(s.id)}
                className="relative rounded-full px-3 py-1.5 text-sm text-white/70 transition-colors hover:text-white"
              >
                {active === s.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-white/10"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                {s.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-1 pl-1 pr-1">
            <a
              href="https://github.com/yusufaliselek"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/yusufaliselek/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>

          <button
            className="md:hidden ml-1 flex h-9 w-9 items-center justify-center rounded-full text-white/80 hover:bg-white/10"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <div className="flex flex-col gap-1">
              <span
                className={`h-0.5 w-4 bg-current transition-transform ${
                  menuOpen ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-4 bg-current transition-opacity ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`h-0.5 w-4 bg-current transition-transform ${
                  menuOpen ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="md:hidden fixed inset-x-4 top-20 z-50 rounded-3xl border border-white/10 bg-ink-900/90 backdrop-blur-xl p-3 shadow-[0_20px_60px_-20px_rgba(16,185,129,0.5)]"
          >
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => handleNav(s.id)}
                className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm transition-colors ${
                  active === s.id
                    ? "bg-white/10 text-white"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span>{s.label}</span>
                <span className="text-white/30">{`0${SECTIONS.indexOf(s) + 1}`}</span>
              </button>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-white/10 pt-3">
              <a
                href="https://github.com/yusufaliselek"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-white/80 hover:bg-white/10"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/yusufaliselek/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-white/80 hover:bg-white/10"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <aside className="pointer-events-none fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 lg:block">
        <div className="pointer-events-auto flex flex-col items-center gap-4 rounded-full border border-white/10 bg-white/[0.03] p-3 backdrop-blur-xl">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => handleNav(s.id)}
              className="group relative flex items-center justify-center"
              aria-label={s.label}
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active === s.id
                    ? "h-6 w-1.5 bg-gradient-to-b from-brand-fuchsia to-brand-cyan"
                    : "h-1.5 w-1.5 bg-white/30 group-hover:bg-white/60"
                }`}
              />
              <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded-full border border-white/10 bg-ink-900/90 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-white/80 opacity-0 backdrop-blur transition-opacity duration-200 group-hover:opacity-100">
                {s.label}
              </span>
            </button>
          ))}
        </div>
      </aside>
    </>
  );
};

export default Navbar;
