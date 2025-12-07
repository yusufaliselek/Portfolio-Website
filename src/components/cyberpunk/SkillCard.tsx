import React from 'react';

type SkillCardProps = {
  skill: string;
  category?: string;
};

const SkillCard: React.FC<SkillCardProps> = ({ skill, category }) => {
  return (
    <div
      className="
        relative
        bg-background-elevated
        border border-ui-border
        p-4
        transition-all duration-300
        hover:border-ui-borderNeon
        hover:shadow-[0_0_12px_rgba(122,0,255,0.25)]
        group
        cursor-pointer
      "
    >
      <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 to-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative z-10">
        <h3 className="text-text-DEFAULT font-mono font-semibold text-lg group-hover:text-neon-cyan/70 transition-colors">
          {skill}
        </h3>
        {category && (
          <p className="text-text-muted text-sm mt-1">{category}</p>
        )}
      </div>
    </div>
  );
};

export default SkillCard;

