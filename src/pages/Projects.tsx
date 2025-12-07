import React from 'react'
import Content from '../components/Content'
import SectionContainer from '../components/cyberpunk/SectionContainer'
import ProjectCard from '../components/cyberpunk/ProjectCard'

const Projects = () => {
    const projects = [
        {
            title: 'Customer CRM',
            description: 'A comprehensive customer relationship management system built with .NET, PostgreSQL, and Next.js. A modern CRM solution featuring customer tracking, sales management, reporting, and analytics capabilities.',
            technologies: ['.NET Core', 'PostgreSQL', 'Next.js', 'TypeScript', 'Entity Framework Core'],
        },
        {
            title: 'Polyvalence',
            description: 'A competency management application designed to track, assess, and develop employee skills and competencies. Features include skill assessment, competency mapping, progress tracking, and comprehensive analytics for organizational talent development.',
            technologies: ['Next.js', 'NestJS', 'Docker', 'TypeORM', 'TailwindCSS', 'PostgreSQL'],
        },
        {
            title: 'Agent Management',
            description: 'A web platform for creating and managing AI agents with customizable behavior configurations. Enables users to define how AI agents should behave, interact, and respond through intuitive management interfaces. Features include agent creation, behavior rule configuration, interaction monitoring, and performance analytics.',
            technologies: ['Next.js', 'TypeScript', 'TailwindCSS', 'Node.js'],
        },
    ];

    return (
        <Content pageName="Projects" content={
            <SectionContainer title="Projects" className="py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={index}
                            title={project.title}
                            description={project.description}
                            technologies={project.technologies}
                        />
                    ))}
                </div>
            </SectionContainer>
        } />
    )
}

export default Projects

