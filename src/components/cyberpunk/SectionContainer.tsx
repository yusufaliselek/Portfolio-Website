import React from 'react';

type SectionContainerProps = {
  children: React.ReactNode;
  title?: string;
  className?: string;
  id?: string;
};

const SectionContainer: React.FC<SectionContainerProps> = ({
  children,
  title,
  className = '',
  id,
}) => {
  return (
    <section id={id} className={`py-16 px-4 sm:px-8 lg:px-20 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {title && (
          <div className="mb-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-pink/80 via-neon-purple/80 to-neon-cyan/80 font-mono mb-4">
              {title}
            </h2>
            <div className="h-1 w-24 mx-auto bg-gradient-to-r from-neon-pink/60 to-neon-cyan/60"></div>
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

export default SectionContainer;

