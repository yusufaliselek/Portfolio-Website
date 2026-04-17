import React from "react";

const AuroraBackground: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-ink-950" />

      <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-brand-violet/30 blur-[120px] animate-blob" />
      <div
        className="absolute top-1/3 -right-40 h-[560px] w-[560px] rounded-full bg-brand-fuchsia/25 blur-[130px] animate-blob"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute -bottom-40 left-1/3 h-[520px] w-[520px] rounded-full bg-brand-cyan/20 blur-[130px] animate-blob"
        style={{ animationDelay: "4s" }}
      />

      <div className="absolute inset-0 grid-bg opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />

      <div className="absolute inset-0 bg-noise opacity-[0.04] mix-blend-overlay" />

      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink-950 via-ink-950/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 via-ink-950/60 to-transparent" />
    </div>
  );
};

export default AuroraBackground;
