import React from 'react'
import { Link } from 'react-router-dom';
import { FaCode } from 'react-icons/fa';

const Navbar = ({ pageName }: { pageName: string }) => {
    const CodeIcon = FaCode as React.ComponentType<{ className?: string; style?: React.CSSProperties }>;

    const menuItems = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Skills', path: '/skills' },
        { name: 'Projects', path: '/projects' },
        { name: 'Contact', path: '/contact' },
    ]

    return (
        <nav className="sticky top-0 z-50 bg-background-DEFAULT border-b border-ui-border backdrop-blur-sm bg-opacity-90">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-20">
                <div className="flex items-center justify-between h-16">
                    <Link to="/" className="flex items-center gap-2 font-mono font-bold text-xl text-neon-cyan/80 hover:text-neon-pink/80 transition-all duration-300 group">
                        <CodeIcon className="text-2xl group-hover:rotate-12 transition-transform duration-300" style={{ filter: 'drop-shadow(0 0 8px rgba(0, 229, 255, 0.6))' }} />
                    </Link>
                    <div className="flex gap-2 sm:gap-4">
                        {menuItems.map((item) => (
                            <Link 
                                to={item.path} 
                                key={item.name}
                                className="relative"
                            >
                                <div 
                                    className={`
                                        px-3 py-2 
                                        font-mono 
                                        text-sm sm:text-base
                                        transition-all duration-300
                                        relative
                                        ${item.name === pageName 
                                            ? "text-neon-cyan/80" 
                                            : "text-text-muted hover:text-text-DEFAULT"
                                        }
                                    `}
                                >
                                    {item.name}
                                    {item.name === pageName && (
                                        <span 
                                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-neon-pink/70 to-neon-cyan/70"
                                            style={{
                                                boxShadow: '0 0 8px rgba(0, 229, 255, 0.3)',
                                            }}
                                        />
                                    )}
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar