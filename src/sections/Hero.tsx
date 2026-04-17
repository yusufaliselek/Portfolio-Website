import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";
import MagneticButton from "../components/ui/MagneticButton";

const ArrowUR = HiArrowUpRight as unknown as React.FC<{ className?: string }>;

const stats = [
  { value: "3+", label: "Years experience" },
  { value: "15+", label: "Shipped projects" },
  { value: "∞", label: "Cups of coffee" },
];

const floatChips = [
  { label: ".NET Core", x: "8%", y: "18%", delay: 0.1 },
  { label: "Next.js", x: "86%", y: "14%", delay: 0.25 },
  { label: "Docker", x: "5%", y: "72%", delay: 0.4 },
  { label: "PostgreSQL", x: "88%", y: "68%", delay: 0.55 },
  { label: "TypeScript", x: "70%", y: "85%", delay: 0.7 },
];

const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const Hero: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.2], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pt-28 md:px-10"
    >
      {/* Floating tech chips */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        {floatChips.map((c) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: c.delay, ease: [0.22, 1, 0.36, 1] }}
            style={{ left: c.x, top: c.y }}
            className="absolute"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 5 + Math.random() * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: c.delay,
              }}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-white/70 backdrop-blur-md shadow-soft"
            >
              {c.label}
            </motion.div>
          </motion.div>
        ))}
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto flex max-w-6xl flex-col items-center text-center"
      >
        {/* Headline */}
        <motion.h1
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
          className="font-display text-display-xl font-semibold tracking-tight text-white text-balance"
        >
          {"Crafting".split("").map((ch, i) => (
            <motion.span
              key={`a-${i}`}
              variants={{
                hidden: { opacity: 0, y: 60, rotate: -8 },
                show: { opacity: 1, y: 0, rotate: 0 },
              }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {ch === " " ? "\u00A0" : ch}
            </motion.span>
          ))}
          <br className="hidden sm:block" />
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 60 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="gradient-text animate-gradient-x"
          >
            digital
          </motion.span>{" "}
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 60 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="inline-block"
          >
            experiences.
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 max-w-2xl text-base md:text-lg text-white/60 leading-relaxed"
        >
          I'm <span className="text-white">Yusuf Ali Selek</span>, a full-stack software developer
          building modern, scalable applications with{" "}
          <span className="text-white/85">Next.js</span>,{" "}
          <span className="text-white/85">.NET Core</span> and{" "}
          <span className="text-white/85">Docker</span>. Clean architecture. Production-ready systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <MagneticButton variant="primary" onClick={() => scrollToId("projects")}>
            See my work
            <ArrowUR className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton variant="ghost" onClick={() => scrollToId("contact")}>
            Get in touch
          </MagneticButton>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 grid w-full max-w-2xl grid-cols-3 divide-x divide-white/10 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-md"
        >
          {stats.map((s) => (
            <div key={s.label} className="px-4 py-5 text-center">
              <div className="font-display text-2xl md:text-3xl font-semibold text-white">
                {s.value}
              </div>
              <div className="mt-1 text-[11px] md:text-xs uppercase tracking-wider text-white/50 font-mono">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
