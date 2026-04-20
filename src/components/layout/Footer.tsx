import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const Github = FaGithub as unknown as React.FC<{ className?: string }>;
const Linkedin = FaLinkedin as unknown as React.FC<{ className?: string }>;
const Mail = HiOutlineMail as unknown as React.FC<{ className?: string }>;

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/5 py-12 px-6 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <div className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-white">
              Let's build something
              <span className="gradient-text animate-gradient-x"> together.</span>
            </div>
            <p className="max-w-md text-sm text-white/50">
              Available for full-stack opportunities, freelance projects, and technical collaborations.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="mailto:yusufaliselek41@gmail.com"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href="https://github.com/yusufaliselek"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/yusufaliselek/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-6 text-xs text-white/40 md:flex-row md:items-center">
          <div className="font-mono">© {year} Yusuf Ali Selek. All rights reserved.</div>
          <div className="font-mono">
            Crafted with React, Tailwind & Framer Motion
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
