import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiDotnet,
  SiPostgresql,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiDocker,
  SiNginx,
  SiGit,
  SiGithub,
  SiPostman,
  SiSwagger,
  SiLinux,
  SiRedis,
  SiRabbitmq,
  SiNodedotjs,
  SiJavascript,
  SiNestjs,
} from "react-icons/si";
import SectionHeading from "../components/ui/SectionHeading";
import Marquee from "../components/ui/Marquee";
import Reveal from "../components/ui/Reveal";

type IconCmp = React.FC<{ className?: string }>;
const I = (c: any) => c as unknown as IconCmp;

type Skill = { name: string; Icon: IconCmp; color: string };

const backend: Skill[] = [
  { name: ".NET Core", Icon: I(SiDotnet), color: "#512BD4" },
  { name: "EF Core", Icon: I(SiDotnet), color: "#512BD4" },
  { name: "PostgreSQL", Icon: I(SiPostgresql), color: "#4169E1" },
  { name: "Redis", Icon: I(SiRedis), color: "#DC382D" },
  { name: "RabbitMQ", Icon: I(SiRabbitmq), color: "#FF6600" },
  { name: "Node.js", Icon: I(SiNodedotjs), color: "#339933" },
  { name: "NestJS", Icon: I(SiNestjs), color: "#E0234E" },
];

const frontend: Skill[] = [
  { name: "Next.js", Icon: I(SiNextdotjs), color: "#ffffff" },
  { name: "TypeScript", Icon: I(SiTypescript), color: "#3178C6" },
  { name: "JavaScript", Icon: I(SiJavascript), color: "#F7DF1E" },
  { name: "Tailwind CSS", Icon: I(SiTailwindcss), color: "#38BDF8" },
];

const devops: Skill[] = [
  { name: "Docker", Icon: I(SiDocker), color: "#2496ED" },
  { name: "Docker Compose", Icon: I(SiDocker), color: "#2496ED" },
  { name: "Ubuntu Server", Icon: I(SiLinux), color: "#E95420" },
  { name: "Nginx", Icon: I(SiNginx), color: "#009639" },
];

const tools: Skill[] = [
  { name: "Git", Icon: I(SiGit), color: "#F05032" },
  { name: "GitHub", Icon: I(SiGithub), color: "#ffffff" },
  { name: "Postman", Icon: I(SiPostman), color: "#FF6C37" },
  { name: "Swagger", Icon: I(SiSwagger), color: "#85EA2D" },
  { name: "Linux Terminal", Icon: I(SiLinux), color: "#E95420" },
];

const categories = [
  { id: "all", label: "All" },
  { id: "backend", label: "Backend" },
  { id: "frontend", label: "Frontend" },
  { id: "devops", label: "DevOps" },
  { id: "tools", label: "Tools" },
];

const allSkills = [
  ...backend.map((s) => ({ ...s, cat: "backend" })),
  ...frontend.map((s) => ({ ...s, cat: "frontend" })),
  ...devops.map((s) => ({ ...s, cat: "devops" })),
  ...tools.map((s) => ({ ...s, cat: "tools" })),
];

const marqueeSkills = Array.from(
  new Map(allSkills.map((s) => [s.name, s])).values()
);

const Skills: React.FC = () => {
  const [active, setActive] = useState<string>("all");
  const list = active === "all" ? allSkills : allSkills.filter((s) => s.cat === active);

  return (
    <section id="skills" className="relative px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Tech Stack"
          title="A toolkit refined through real projects."
          description="The technologies I use day-to-day to design, build and ship full-stack products."
        />

        <div className="mt-14 space-y-3">
          <Marquee>
            {marqueeSkills.map((s) => (
              <div
                key={s.name}
                className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 backdrop-blur-md"
              >
                <s.Icon
                  className="h-4 w-4"
                />
                <span className="text-sm font-mono text-white/80">{s.name}</span>
              </div>
            ))}
          </Marquee>
          <Marquee reverse>
            {[...marqueeSkills].reverse().map((s) => (
              <div
                key={`r-${s.name}`}
                className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 backdrop-blur-md"
              >
                <s.Icon className="h-4 w-4" />
                <span className="text-sm font-mono text-white/80">{s.name}</span>
              </div>
            ))}
          </Marquee>
        </div>

        {/* Filter tabs */}
        <div className="mt-16 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active === c.id ? "text-white" : "text-white/55 hover:text-white/85"
              }`}
            >
              {active === c.id && (
                <motion.span
                  layoutId="skills-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-white/10 border border-white/15"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              {c.label}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {list.map((s, idx) => (
              <motion.div
                key={s.name + s.cat}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.025,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-4 backdrop-blur-sm transition-colors hover:border-white/25"
              >
                <span
                  className="absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                  style={{ background: s.color }}
                />
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]"
                  style={{ color: s.color }}
                >
                  <s.Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="truncate font-medium text-white/90">{s.name}</div>
                  <div className="truncate text-[10px] font-mono uppercase tracking-wider text-white/40">
                    {s.cat}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1} className="mt-10">
          <p className="text-sm font-mono text-white/40">
            {"// And always learning more."}
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;
