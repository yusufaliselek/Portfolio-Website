import React from 'react'
import Content from '../components/Content'
import NeonButton from '../components/cyberpunk/NeonButton'
import SectionContainer from '../components/cyberpunk/SectionContainer'

const Home = () => {
    const handleScrollToContact = () => {
        const contactSection = document.getElementById('contact-section');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.location.href = '/contact';
        }
    };

    const handleScrollToAbout = () => {
        const aboutSection = document.getElementById('about-section');
        if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.location.href = '/about';
        }
    };

    return (
        <Content pageName="Home" content={
            <SectionContainer className="min-h-screen flex items-center justify-center">
                <div className="text-center space-y-8">
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <p className="text-2xl md:text-3xl font-mono text-neon-cyan/80 font-light tracking-wider">
                                Hi, I'm Yusuf
                            </p>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan/80 via-neon-pink/80 to-neon-purple/80">
                                I am a Software Developer
                            </h1>
                        </div>
                        <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto font-mono leading-relaxed">
                            I craft modern, scalable applications using Next.js, .NET Core, and Docker. 
                            Passionate about clean code, architecture, and bringing ideas to life through technology.
                        </p>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
                        <NeonButton 
                            variant="cyan" 
                            onClick={handleScrollToAbout}
                            className="w-full sm:w-auto"
                        >
                            About Me
                        </NeonButton>
                        <NeonButton 
                            variant="pink" 
                            onClick={handleScrollToContact}
                            className="w-full sm:w-auto"
                        >
                            Get In Touch
                        </NeonButton>
                    </div>

                    <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        <div className="bg-background-elevated border border-ui-border p-6 hover:border-ui-borderNeon transition-all duration-300">
                            <div className="text-neon-cyan/70 text-3xl mb-2">💻</div>
                            <h3 className="text-neon-cyan/80 font-mono font-bold mb-2">Frontend</h3>
                            <p className="text-text-muted text-sm">Next.js, TypeScript, Tailwind CSS</p>
                        </div>
                        <div className="bg-background-elevated border border-ui-border p-6 hover:border-ui-borderNeon transition-all duration-300">
                            <div className="text-neon-pink/70 text-3xl mb-2">⚙️</div>
                            <h3 className="text-neon-pink/80 font-mono font-bold mb-2">Backend</h3>
                            <p className="text-text-muted text-sm">.NET Core, EF Core, REST APIs</p>
                        </div>
                        <div className="bg-background-elevated border border-ui-border p-6 hover:border-ui-borderNeon transition-all duration-300">
                            <div className="text-neon-purple/70 text-3xl mb-2">🐳</div>
                            <h3 className="text-neon-purple/80 font-mono font-bold mb-2">DevOps</h3>
                            <p className="text-text-muted text-sm">Docker, Docker Compose, Ubuntu</p>
                        </div>
                    </div>
                </div>
            </SectionContainer>
        } />
    )
}

export default Home