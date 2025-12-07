import React from 'react'
import Content from '../components/Content'
import SectionContainer from '../components/cyberpunk/SectionContainer'

const About = () => {
    return (
        <Content pageName="About" content={
            <SectionContainer title="About Me" className="py-20" id="about-section">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-background-elevated border border-ui-border p-8 space-y-6">
                        <p className="text-text-DEFAULT text-lg leading-relaxed font-mono">
                            I am a software developer with <span className="text-neon-cyan/70 font-semibold">3 years of experience</span> building modern applications using{' '}
                            <span className="text-neon-pink/70">Next.js</span>, <span className="text-neon-pink/70">.NET Web API</span>,{' '}
                            <span className="text-neon-pink/70">PostgreSQL</span>, and <span className="text-neon-pink/70">Docker</span>.
                        </p>
                        
                        <p className="text-text-DEFAULT text-lg leading-relaxed font-mono">
                            I work with <span className="text-neon-cyan/70">Dockerfiles</span>, images, containers,{' '}
                            <span className="text-neon-cyan/70">Docker Compose YAML</span> setups, and{' '}
                            <span className="text-neon-cyan/70">Ubuntu server</span> deployments. I build{' '}
                            <span className="text-neon-purple/70">REST APIs</span> using <span className="text-neon-purple/70">.NET Core</span> and{' '}
                            <span className="text-neon-purple/70">Entity Framework Core</span> following{' '}
                            <span className="text-neon-purple/70">clean architecture</span> principles.
                        </p>
                        
                        <p className="text-text-DEFAULT text-lg leading-relaxed font-mono">
                            On the frontend, I build responsive interfaces with <span className="text-neon-green/70">Next.js</span> and{' '}
                            <span className="text-neon-green/70">TypeScript</span>. I understand the concepts behind{' '}
                            <span className="text-text-muted">Redis</span>, <span className="text-text-muted">RabbitMQ</span>,{' '}
                            <span className="text-text-muted">Kafka</span>, and <span className="text-text-muted">unit testing</span>, but have not used them professionally yet.
                        </p>
                    </div>

                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-background-elevated border border-ui-border p-6 hover:border-ui-borderNeon transition-all duration-300">
                            <h3 className="text-neon-cyan/80 text-xl font-bold font-mono mb-3">Experience</h3>
                            <p className="text-text-muted font-mono">3+ years of professional development experience</p>
                        </div>
                        <div className="bg-background-elevated border border-ui-border p-6 hover:border-ui-borderNeon transition-all duration-300">
                            <h3 className="text-neon-pink/80 text-xl font-bold font-mono mb-3">Focus</h3>
                            <p className="text-text-muted font-mono">Full-stack development with modern technologies</p>
                        </div>
                    </div>
                </div>
            </SectionContainer>
        } />
    )
}

export default About