import React from 'react';

type NeonButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'pink' | 'cyan' | 'purple' | 'green';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
};

const NeonButton: React.FC<NeonButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'pink',
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const variantStyles = {
    pink: {
      border: 'border-neon-pink',
      text: 'text-neon-pink',
      glow: 'shadow-[0_0_8px_rgba(255,0,200,0.25),0_0_15px_rgba(255,0,200,0.15)]',
      hoverGlow: 'hover:shadow-[0_0_12px_rgba(255,0,200,0.4),0_0_20px_rgba(255,0,200,0.25)]',
    },
    cyan: {
      border: 'border-neon-cyan',
      text: 'text-neon-cyan',
      glow: 'shadow-[0_0_8px_rgba(0,229,255,0.25),0_0_15px_rgba(0,229,255,0.15)]',
      hoverGlow: 'hover:shadow-[0_0_12px_rgba(0,229,255,0.4),0_0_20px_rgba(0,229,255,0.25)]',
    },
    purple: {
      border: 'border-neon-purple',
      text: 'text-neon-purple',
      glow: 'shadow-[0_0_8px_rgba(164,0,255,0.25),0_0_15px_rgba(164,0,255,0.15)]',
      hoverGlow: 'hover:shadow-[0_0_12px_rgba(164,0,255,0.4),0_0_20px_rgba(164,0,255,0.25)]',
    },
    green: {
      border: 'border-neon-green',
      text: 'text-neon-green',
      glow: 'shadow-[0_0_8px_rgba(57,255,20,0.25),0_0_15px_rgba(57,255,20,0.15)]',
      hoverGlow: 'hover:shadow-[0_0_12px_rgba(57,255,20,0.4),0_0_20px_rgba(57,255,20,0.25)]',
    },
  };

  const styles = variantStyles[variant];

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        px-6 py-3 
        ${styles.border} ${styles.text}
        border-2 
        bg-background-elevated
        ${styles.glow}
        ${styles.hoverGlow}
        transition-all duration-300
        font-mono font-semibold
        uppercase tracking-wider
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      style={{
        textShadow: `0 0 6px currentColor`,
      }}
    >
      {children}
    </button>
  );
};

export default NeonButton;

