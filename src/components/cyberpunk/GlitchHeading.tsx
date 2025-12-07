import React from 'react';

type GlitchHeadingProps = {
  text: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
};

const GlitchHeading: React.FC<GlitchHeadingProps> = ({ 
  text, 
  className = '', 
  size = 'xl' 
}) => {
  const sizeClasses = {
    sm: 'text-2xl',
    md: 'text-3xl',
    lg: 'text-4xl',
    xl: 'text-5xl',
    '2xl': 'text-6xl',
  };

  return (
    <h1 
      className={`${sizeClasses[size]} font-bold relative inline-block ${className}`}
      style={{
        textShadow: `
          0 0 8px rgba(255, 0, 200, 0.3),
          0 0 15px rgba(255, 0, 200, 0.2),
          0 0 25px rgba(255, 0, 200, 0.1),
          1px 1px 0px rgba(0, 229, 255, 0.5)
        `,
      }}
    >
      <span 
        className="text-neon-pink relative z-10"
        style={{
          animation: 'glitch 3s infinite',
        }}
      >
        {text}
      </span>
      <span 
        className="absolute top-0 left-0 text-neon-cyan opacity-50"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
          animation: 'glitch-top 2s infinite',
        }}
      >
        {text}
      </span>
      <span 
        className="absolute top-0 left-0 text-neon-purple opacity-50"
        style={{
          clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)',
          animation: 'glitch-bottom 2.5s infinite',
        }}
      >
        {text}
      </span>
      <style>{`
        @keyframes glitch {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
        }
        @keyframes glitch-top {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(-1px, -1px); }
          40% { transform: translate(1px, 1px); }
          60% { transform: translate(-1px, 1px); }
          80% { transform: translate(1px, -1px); }
        }
        @keyframes glitch-bottom {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(1px, 1px); }
          40% { transform: translate(-1px, -1px); }
          60% { transform: translate(1px, -1px); }
          80% { transform: translate(-1px, 1px); }
        }
      `}</style>
    </h1>
  );
};

export default GlitchHeading;

