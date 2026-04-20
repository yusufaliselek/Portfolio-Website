import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { PulseLoader } from "react-spinners";
import { HiOutlineMail } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";
import SectionHeading from "../components/ui/SectionHeading";
import MagneticButton from "../components/ui/MagneticButton";
import Reveal from "../components/ui/Reveal";
import { Toast } from "../components/Toast";

const Mail = HiOutlineMail as unknown as React.FC<{ className?: string }>;
const Github = FaGithub as unknown as React.FC<{ className?: string }>;
const Linkedin = FaLinkedin as unknown as React.FC<{ className?: string }>;
const ArrowUR = HiArrowUpRight as unknown as React.FC<{ className?: string }>;

type Form = { name: string; email: string; message: string };
const empty: Form = { name: "", email: "", message: "" };

const Contact: React.FC = () => {
  const [form, setForm] = useState<Form>(empty);
  const [loading, setLoading] = useState(false);

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    axios
      .post("https://formspree.io/f/xbjvlyvn", form)
      .then(() => {
        setLoading(false);
        Toast.fire({ icon: "success", title: "Message sent successfully!" });
        setForm(empty);
      })
      .catch(() => {
        setLoading(false);
        Toast.fire({ icon: "error", title: "Message could not be sent!" });
      });
  };

  return (
    <section id="contact" className="relative px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Have an idea? Let's make it real."
          description="Whether you have a project in mind, a role to fill, or just want to say hi — my inbox is always open."
          align="center"
          className="mx-auto text-center"
        />

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-5">
          {/* Left: info */}
          <Reveal className="lg:col-span-2">
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-violet/15 via-ink-900/80 to-brand-cyan/10 p-8 md:p-10">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-fuchsia/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-28 -left-10 h-72 w-72 rounded-full bg-brand-cyan/15 blur-3xl" />

              <div className="relative">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
                  Let's connect
                </div>
                <h3 className="mt-4 font-display text-3xl md:text-4xl font-semibold text-white leading-tight">
                  Open to{" "}
                  <span className="gradient-text animate-gradient-x">new opportunities</span>
                </h3>
                <p className="mt-4 text-white/60 leading-relaxed">
                  Reach out for full-stack roles, freelance projects, or just to chat about tech.
                  I usually reply within a day.
                </p>

                <div className="mt-8 space-y-3">
                  <a
                    href="mailto:yusufaliselek41@gmail.com"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-white/40">
                          Email
                        </div>
                        <div className="text-sm text-white/90">yusufaliselek41@gmail.com</div>
                      </div>
                    </div>
                    <ArrowUR className="h-4 w-4 text-white/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </a>

                  <a
                    href="https://github.com/yusufaliselek"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80">
                        <Github className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-white/40">
                          GitHub
                        </div>
                        <div className="text-sm text-white/90">@yusufaliselek</div>
                      </div>
                    </div>
                    <ArrowUR className="h-4 w-4 text-white/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/yusufaliselek/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80">
                        <Linkedin className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-white/40">
                          LinkedIn
                        </div>
                        <div className="text-sm text-white/90">/in/yusufaliselek</div>
                      </div>
                    </div>
                    <ArrowUR className="h-4 w-4 text-white/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-sm md:p-10">
              <form onSubmit={onSubmit} className="space-y-5">
                <FloatingField
                  id="name"
                  label="Your name"
                  value={form.name}
                  onChange={onChange}
                />
                <FloatingField
                  id="email"
                  type="email"
                  label="Email address"
                  value={form.email}
                  onChange={onChange}
                />
                <FloatingField
                  id="message"
                  label="Message"
                  textarea
                  value={form.message}
                  onChange={onChange}
                />

                <div className="flex items-center justify-between pt-2">
                  <div className="text-xs font-mono text-white/40">
                    Powered by Formspree
                  </div>
                  <MagneticButton type="submit" variant="primary" disabled={loading}>
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <PulseLoader color="#05050A" size={6} speedMultiplier={0.7} />
                        <span>Sending…</span>
                      </span>
                    ) : (
                      <>
                        Send message
                        <ArrowUR className="h-4 w-4" />
                      </>
                    )}
                  </MagneticButton>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

type FieldProps = {
  id: keyof Form;
  label: string;
  value: string;
  type?: string;
  textarea?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
};

const FloatingField: React.FC<FieldProps> = ({
  id,
  label,
  value,
  type = "text",
  textarea,
  onChange,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-4 z-10 bg-ink-900 px-1.5 font-mono text-[11px] uppercase tracking-wider transition-all duration-200 ${
          value
            ? "-top-2 text-brand-fuchsia"
            : "top-4 text-white/40 group-focus-within:-top-2 group-focus-within:text-brand-fuchsia"
        }`}
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          value={value}
          onChange={onChange}
          rows={5}
          required
          className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-4 text-white/90 outline-none transition-colors focus:border-white/30 focus:bg-white/[0.04]"
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          required
          className="w-full rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-4 text-white/90 outline-none transition-colors focus:border-white/30 focus:bg-white/[0.04]"
        />
      )}
    </motion.div>
  );
};

export default Contact;
