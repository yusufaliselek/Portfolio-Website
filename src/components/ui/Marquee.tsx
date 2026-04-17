import React from "react";

type Props = {
  children: React.ReactNode;
  reverse?: boolean;
  className?: string;
  pauseOnHover?: boolean;
};

const Marquee: React.FC<Props> = ({
  children,
  reverse = false,
  className = "",
  pauseOnHover = true,
}) => {
  return (
    <div className={`group relative overflow-hidden mask-fade-edges ${className}`}>
      <div
        className={`flex gap-6 w-max ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } ${pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""}`}
      >
        <div className="flex gap-6 shrink-0">{children}</div>
        <div className="flex gap-6 shrink-0" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
