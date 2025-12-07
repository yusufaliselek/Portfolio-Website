import React from 'react'
import Navbar from './Navbar'
import Footer from './cyberpunk/Footer'
import '../App.css';

const homeImage = require('../assets/photos/home-1.jpg');

const Content = ({ pageName, content }: { pageName: string, content: React.ReactNode }) => {

    return (
        <div className='min-h-screen flex flex-col bg-background-DEFAULT relative'>
            {/* Background Image with Dark Overlay */}
            <div 
                className="fixed inset-0 z-0"
                style={{
                    backgroundImage: `url(${homeImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    backgroundAttachment: 'fixed',
                    filter: 'brightness(0.7) contrast(1.1)',
                }}
            >
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/50"></div>
            </div>
            
            {/* Content */}
            <div className="relative z-10 min-h-screen flex flex-col">
                <Navbar pageName={pageName} />
                <main className='flex-grow'>
                    {content}
                </main>
                <Footer />
            </div>
        </div>
    )
}

export default Content