import React from 'react';
import SkillCard from './SkillCard';

type Skill = {
  name: string;
  category?: string;
};

type SkillGridProps = {
  skills: Skill[];
  columns?: 2 | 3 | 4;
};

const SkillGrid: React.FC<SkillGridProps> = ({ skills, columns = 3 }) => {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-4`}>
      {skills.map((skill, index) => (
        <SkillCard key={index} skill={skill.name} category={skill.category} />
      ))}
    </div>
  );
};

export default SkillGrid;

