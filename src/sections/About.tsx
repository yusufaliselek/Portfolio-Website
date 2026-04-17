import React from "react";
import { HiCodeBracket, HiRocketLaunch, HiSparkles } from "react-icons/hi2";
import { FaDocker } from "react-icons/fa";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import GitHubStats from "../components/ui/GitHubStats";

const Code = HiCodeBracket as unknown as React.FC<{ className?: string }>;
const Rocket = HiRocketLaunch as unknown as React.FC<{ className?: string }>;
const Sparkles = HiSparkles as unknown as React.FC<{ className?: string }>;
const Docker = FaDocker as unknown as React.FC<{ className?: string }>;

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative px-6 py-28 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About"
          title="Full-stack developer focused on clean architecture & shipping great products."
          description="I design and build modern web applications end-to-end — from scalable .NET APIs and Docker-based infrastructure to polished Next.js interfaces. I care about code quality, maintainability and the details that make a product feel great to use."
        />

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-6 md:grid-rows-[auto_auto] auto-rows-auto">
          {/* Big card — who I am */}
          <Reveal className="md:col-span-4 md:row-span-2">
            <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 backdrop-blur-sm transition-colors hover:border-white/20">
              <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-brand-violet/20 blur-3xl transition-opacity duration-500 group-hover:opacity-80" />
              <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-brand-cyan/10 blur-3xl" />

              <div className="relative space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono text-white/70">
                  <Sparkles className="h-3.5 w-3.5 text-brand-fuchsia" />
                  Who I am
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-semibold text-white leading-tight">
                  Turning complex problems into{" "}
                  <span className="gradient-text animate-gradient-x">elegant systems</span>.
                </h3>

                <div className="space-y-4 text-white/65 leading-relaxed">
                  <p>
                    I've spent the last{" "}
                    <span className="text-white">3+ years</span> building full-stack products
                    — from clean-architecture REST APIs with{" "}
                    <span className="text-white/85">.NET Core</span> &{" "}
                    <span className="text-white/85">EF Core</span>, to responsive
                    interfaces with <span className="text-white/85">Next.js</span>{" "}
                    and <span className="text-white/85">TypeScript</span>.
                  </p>
                  <p>
                    I also own the infrastructure layer: writing{" "}
                    <span className="text-white/85">Dockerfiles</span>, orchestrating
                    services with <span className="text-white/85">Docker Compose</span>,
                    and deploying onto <span className="text-white/85">Ubuntu servers</span>{" "}
                    behind <span className="text-white/85">Nginx</span>.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-2">
                  {[
                    { k: "Backend", v: ".NET / PostgreSQL" },
                    { k: "Frontend", v: "Next.js / TS" },
                    { k: "DevOps", v: "Docker / Ubuntu" },
                  ].map((r) => (
                    <div
                      key={r.k}
                      className="rounded-2xl border border-white/5 bg-white/[0.03] p-3"
                    >
                      <div className="text-[10px] font-mono uppercase tracking-wider text-white/40">
                        {r.k}
                      </div>
                      <div className="mt-1 text-sm text-white/85">{r.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Experience */}
          <Reveal delay={0.05} className="md:col-span-2">
            <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-white/20">
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-violet/30 to-brand-fuchsia/20 text-brand-fuchsia">
                  <Rocket className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                  Experience
                </span>
              </div>
              <div className="mt-6 font-display text-5xl font-semibold text-white">
                3<span className="text-brand-fuchsia">+</span>
              </div>
              <div className="mt-2 text-sm text-white/60">
                Years of professional development experience
              </div>
            </div>
          </Reveal>

          {/* Focus */}
          <Reveal delay={0.1} className="md:col-span-2">
            <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-white/20">
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-cyan/30 to-brand-blue/20 text-brand-cyan">
                  <Code className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                  Focus
                </span>
              </div>
              <div className="mt-6 font-display text-xl font-semibold text-white leading-tight">
                Clean architecture & developer-first APIs
              </div>
              <div className="mt-2 text-sm text-white/60">
                Maintainable code that scales with the product.
              </div>
            </div>
          </Reveal>

          {/* GitHub activity */}
          <Reveal delay={0.15} className="md:col-span-3">
            <GitHubStats />
          </Reveal>

          {/* Infra card */}
          <Reveal delay={0.2} className="md:col-span-3">
            <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-violet/10 via-transparent to-brand-cyan/10 p-6 transition-colors hover:border-white/20">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-blue/15 text-brand-blue">
                  <Docker className="h-4 w-4" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                  Infrastructure
                </span>
              </div>
              <h4 className="mt-5 font-display text-xl font-semibold text-white">
                From Dockerfile to production
              </h4>
              <p className="mt-2 text-sm text-white/60">
                Containerizing apps, writing compose stacks, and deploying on Ubuntu
                with Nginx reverse proxies — I own the pipeline end-to-end.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
