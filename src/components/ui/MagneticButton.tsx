import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "ghost";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
};

const MagneticButton: React.FC<Props> = ({
  children,
  onClick,
  href,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(my, { stiffness: 220, damping: 18, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    mx.set(relX * 0.25);
    my.set(relY * 0.25);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const baseClasses =
    "group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-medium tracking-tight transition-colors duration-300 will-change-transform disabled:opacity-50 disabled:cursor-not-allowed select-none";

  const variantClasses =
    variant === "primary"
      ? "text-ink-950 bg-white hover:bg-white/90"
      : "text-white/90 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20";

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x, y }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          aria-label={ariaLabel}
          className={`${baseClasses} ${variantClasses} ${className}`}
        >
          {variant === "primary" && (
            <span className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand-fuchsia via-brand-violet to-brand-cyan opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-70" />
          )}
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={`${baseClasses} ${variantClasses} ${className}`}
        >
          {variant === "primary" && (
            <span className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand-fuchsia via-brand-violet to-brand-cyan opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-70" />
          )}
          {children}
        </button>
      )}
    </motion.div>
  );

  return content;
};

export default MagneticButton;
