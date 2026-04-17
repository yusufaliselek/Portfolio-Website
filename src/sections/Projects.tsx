import React from "react";
import { motion } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";
import SectionHeading from "../components/ui/SectionHeading";

const ArrowUR = HiArrowUpRight as unknown as React.FC<{ className?: string }>;

type Project = {
  index: string;
  title: string;
  description: string;
  technologies: string[];
  gradient: string;
  accent: string;
  tag: string;
};

const projects: Project[] = [
  {
    index: "01",
    title: "Customer CRM",
    description:
      "A comprehensive customer relationship management system. Customer tracking, sales management, reporting and analytics — built on .NET, PostgreSQL and Next.js.",
    technologies: [".NET Core", "PostgreSQL", "Next.js", "TypeScript", "EF Core"],
    gradient: "from-brand-violet/30 via-brand-fuchsia/20 to-transparent",
    accent: "#34D399",
    tag: "Full-stack · SaaS",
  },
  {
    index: "02",
    title: "Polyvalence",
    description:
      "Competency management app to track, assess and develop employee skills. Skill matrices, competency mapping and progress tracking with robust analytics.",
    technologies: ["Next.js", "NestJS", "Docker", "TypeORM", "Tailwind", "PostgreSQL"],
    gradient: "from-brand-cyan/25 via-brand-blue/15 to-transparent",
    accent: "#22D3EE",
    tag: "HR · Platform",
  },
  {
    index: "03",
    title: "Agent Management",
    description:
      "A web platform to create and manage AI agents with customizable behavior. Agent creation, behavior rules, interaction monitoring and performance analytics.",
    technologies: ["Next.js", "TypeScript", "Tailwind", "Node.js"],
    gradient: "from-brand-mint/25 via-brand-violet/15 to-transparent",
    accent: "#5EEAD4",
    tag: "AI · Tooling",
  },
];

const ProjectCard: React.FC<{ project: Project; idx: number }> = ({ project, idx }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <div
        className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${project.gradient} p-[1px] transition-colors duration-500 hover:border-white/25`}
      >
        <div className="relative flex h-full flex-col rounded-[calc(1.5rem-1px)] bg-ink-900/80 p-8 backdrop-blur-xl md:p-10">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                {project.tag}
              </div>
              <h3 className="mt-3 font-display text-2xl md:text-3xl font-semibold text-white">
                {project.title}
              </h3>
            </div>
            <div
              className="font-display text-5xl md:text-6xl font-semibold leading-none opacity-15"
              style={{ color: project.accent }}
            >
              {project.index}
            </div>
          </div>

          {/* Description */}
          <p className="mt-5 text-white/60 leading-relaxed">{project.description}</p>

          {/* Tech */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-mono text-white/70"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Footer line */}
          <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-5">
            <div className="flex items-center gap-2 text-xs font-mono text-white/50">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: project.accent }}
              />
              Case study
            </div>
            <div className="flex items-center gap-1.5 text-sm text-white/70 transition-colors group-hover:text-white">
              <span>Explore</span>
              <motion.span
                initial={{ x: 0, y: 0 }}
                whileHover={{ x: 2, y: -2 }}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5"
              >
                <ArrowUR className="h-4 w-4" />
              </motion.span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  return (
    <section id="projects" className="relative px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects I've built and shipped."
            description="A glimpse at some of the things I've designed and built from scratch — combining thoughtful architecture with polished front-ends."
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {projects.map((p, idx) => (
            <div
              key={p.title}
              className={idx === 0 ? "lg:col-span-2" : ""}
            >
              <ProjectCard project={p} idx={idx} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
