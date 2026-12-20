import React from 'react';

interface BadalHeroProps {
    showNav?: boolean;
    syncSite?: boolean;
    defaultTheme?: 'light' | 'dark';
}

declare const BadalHero: React.FC<BadalHeroProps>;
export default BadalHero;
