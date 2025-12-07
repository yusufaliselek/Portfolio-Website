import React from 'react'
import Content from '../components/Content'
import SectionContainer from '../components/cyberpunk/SectionContainer'
import SkillGrid from '../components/cyberpunk/SkillGrid'

const Skills = () => {
    const backendSkills = [
        { name: '.NET', category: 'Backend' },
        { name: 'EF Core', category: 'Backend' },
        { name: 'REST APIs', category: 'Backend' },
        { name: 'SQL', category: 'Backend' },
        { name: 'PostgreSQL', category: 'Backend' },
        { name: 'Clean Architecture', category: 'Backend' },
    ];

    const frontendSkills = [
        { name: 'Next.js', category: 'Frontend' },
        { name: 'TypeScript', category: 'Frontend' },
        { name: 'Tailwind', category: 'Frontend' },
        { name: 'API Integration', category: 'Frontend' },
    ];

    const devopsSkills = [
        { name: 'Docker', category: 'DevOps' },
        { name: 'Docker Compose', category: 'DevOps' },
        { name: 'Ubuntu Server', category: 'DevOps' },
        { name: 'Nginx', category: 'DevOps' },
    ];

    const toolsSkills = [
        { name: 'Git', category: 'Tools' },
        { name: 'GitHub', category: 'Tools' },
        { name: 'Postman', category: 'Tools' },
        { name: 'Swagger', category: 'Tools' },
        { name: 'VS Code', category: 'Tools' },
        { name: 'Linux Terminal', category: 'Tools' },
    ];

    const basicKnowledge = [
        { name: 'Redis', category: 'Basic Knowledge' },
        { name: 'RabbitMQ', category: 'Basic Knowledge' },
        { name: 'Kafka', category: 'Basic Knowledge' },
        { name: 'Unit Testing', category: 'Basic Knowledge' },
    ];

    return (
        <Content pageName="Skills" content={
            <SectionContainer title="Skills" className="py-20">
                <div className="space-y-12">
                    <div>
                        <h3 className="text-2xl font-bold text-neon-cyan/80 mb-6 font-mono">Backend</h3>
                        <SkillGrid skills={backendSkills} columns={3} />
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold text-neon-pink/80 mb-6 font-mono">Frontend</h3>
                        <SkillGrid skills={frontendSkills} columns={3} />
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold text-neon-purple/80 mb-6 font-mono">DevOps</h3>
                        <SkillGrid skills={devopsSkills} columns={3} />
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold text-neon-green/80 mb-6 font-mono">Tools</h3>
                        <SkillGrid skills={toolsSkills} columns={3} />
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold text-text-muted mb-6 font-mono">Basic Knowledge</h3>
                        <SkillGrid skills={basicKnowledge} columns={3} />
                    </div>
                </div>
            </SectionContainer>
        } />
    )
}

export default Skills

