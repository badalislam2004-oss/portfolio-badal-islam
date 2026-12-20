import React from 'react';
import BadalHero from '../components/badal-hero/BadalHero';

interface HeroProps {
    theme?: 'light' | 'dark';
    isLoading?: boolean;
}

const Hero: React.FC<HeroProps> = ({ theme = 'dark' }) => {
    return (
        <section id="home" style={{ width: '100%', padding: 0 }}>
            <BadalHero showNav={false} syncSite={true} defaultTheme={theme} />
        </section>
    );
};

export default Hero;
