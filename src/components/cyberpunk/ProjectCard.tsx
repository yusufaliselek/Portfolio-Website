import React from 'react';
import NeonButton from './NeonButton';

type ProjectCardProps = {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
};

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  technologies,
  githubUrl,
  liveUrl,
  imageUrl,
}) => {
  return (
    <div
      className="
        relative
        bg-background-elevated
        border border-ui-border
        overflow-hidden
        transition-all duration-300
        hover:border-ui-borderNeon
        hover:shadow-[0_0_15px_rgba(122,0,255,0.3)]
        group
      "
    >
      {imageUrl && (
        <div className="h-48 overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-neon-cyan/80 mb-2 font-mono">
          {title}
        </h3>
        <p className="text-text-DEFAULT mb-4 text-text-muted">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-background-secondary border border-ui-border text-xs text-text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-3">
          {githubUrl && (
            <NeonButton
              variant="purple"
              onClick={() => window.open(githubUrl, '_blank')}
              className="text-sm px-4 py-2"
            >
              GitHub
            </NeonButton>
          )}
          {liveUrl && (
            <NeonButton
              variant="cyan"
              onClick={() => window.open(liveUrl, '_blank')}
              className="text-sm px-4 py-2"
            >
              Live Demo
            </NeonButton>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

