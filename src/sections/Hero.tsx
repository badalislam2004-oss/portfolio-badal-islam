import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroHoloScene from '../components/HeroHoloScene';
import { smoothScrollTo } from '../utils/lenis';

interface HeroProps {
    theme?: 'light' | 'dark';
    isLoading?: boolean;
}

const HERO_EASE = [0.16, 1, 0.3, 1] as const;

const MARQUEE_ITEMS = [
    'BUILD SMARTER',
    'GROW FASTER',
    'SCALE GLOBAL',
    'TRACK PRECISION',
];

const Hero: React.FC<HeroProps> = () => {
    const scrollToContact = () => {
        const contactEl = document.getElementById('contact');
        if (contactEl) {
            smoothScrollTo(contactEl);
        } else {
            smoothScrollTo(window.innerHeight);
        }
    };

    return (
        <section
            id="home"
            className="hero-section"
            style={{
                position: 'relative',
                width: '100%',
                minHeight: '100svh',
                backgroundColor: '#050a05',
                color: '#f3fbe9',
                '--bg-color': '#050a05',
                '--text-color': '#f3fbe9',
                '--text-color-rgb': '243, 251, 233',
                '--accent-color': '#9cf06a',
                paddingTop: 'var(--header-height)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                overflow: 'hidden',
                userSelect: 'none',
            } as React.CSSProperties}
        >
            {/* Atmospheric Analytics Workspace Background Photo */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: 'url(/hero-analytics-bg.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center right',
                    opacity: 0.22,
                    filter: 'saturate(0.7) contrast(1.08)',
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
            />

            {/* Atmospheric Cosmic Background Lighting & Subtle Scanline Texture */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                        'radial-gradient(900px 600px at 75% 45%, rgba(156, 240, 106, 0.14), transparent 70%)',
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
            />
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage:
                        'repeating-linear-gradient(to bottom, rgba(242, 253, 232, 0.022) 0px, rgba(242, 253, 232, 0.022) 1px, transparent 1px, transparent 3px)',
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
            />

            {/* Main 2-Column Split: Left Copy + Right Motion-Graphics Laptop */}
            <div
                className="container"
                style={{
                    position: 'relative',
                    zIndex: 4,
                    flex: 1,
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
                    alignItems: 'center',
                    gap: 'clamp(28px, 4vw, 56px)',
                    paddingTop: 'clamp(20px, 3.5vw, 40px)',
                    paddingBottom: 'clamp(24px, 3.5vw, 40px)',
                }}
            >
                {/* Left Column: Conversion-Focused Positioning */}
                <div style={{ maxWidth: '600px' }}>
                    {/* Status Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: HERO_EASE }}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            marginBottom: 'clamp(0.9rem, 2vw, 1.35rem)',
                        }}
                    >
                        <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#abee77"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="12" cy="12" r="10" />
                            <path d="M2 12h20" />
                            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                        </svg>
                        <span
                            style={{
                                fontSize: '10px',
                                fontWeight: 700,
                                letterSpacing: '0.22em',
                                textTransform: 'uppercase',
                                color: 'rgba(242, 253, 232, 0.75)',
                            }}
                        >
                            AVAILABLE FOR GLOBAL MISSIONS
                        </span>
                    </motion.div>

                    {/* 3-Line Display Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.08, ease: HERO_EASE }}
                        style={{
                            fontSize: 'clamp(2.2rem, 4.6vw, 3.9rem)',
                            fontWeight: 600,
                            lineHeight: 1.04,
                            letterSpacing: '-0.03em',
                            textTransform: 'uppercase',
                            margin: '0 0 clamp(1rem, 2.2vw, 1.5rem)',
                            color: '#f2fde8',
                        }}
                    >
                        SCALE REVENUE
                        <br />
                        <span style={{ color: '#abee77' }}>WITH DATA-DRIVEN</span>
                        <br />
                        PERFORMANCE ADS.
                    </motion.h1>

                    {/* Concise Bio */}
                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.16, ease: HERO_EASE }}
                        style={{
                            fontSize: 'clamp(0.92rem, 1.15vw, 1.02rem)',
                            lineHeight: 1.65,
                            fontWeight: 300,
                            color: 'rgba(242, 253, 232, 0.78)',
                            maxWidth: '520px',
                            margin: '0 0 clamp(1.5rem, 2.8vw, 2rem)',
                        }}
                    >
                        I am <strong style={{ color: '#f2fde8', fontWeight: 600 }}>Md Badal Islam</strong>, a Performance Marketing &amp; Analytics Specialist based in Dhaka, Bangladesh, helping global brands make smarter growth decisions with Meta Ads, Google Ads, GA4, Server-Side Tracking, and TikTok Marketing.
                    </motion.p>

                    {/* Dual CTA Pill Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.24, ease: HERO_EASE }}
                        style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: '14px',
                        }}
                    >
                        <button
                            type="button"
                            onClick={scrollToContact}
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '14px 30px',
                                borderRadius: '999px',
                                backgroundColor: '#abee77',
                                color: '#080a07',
                                border: 'none',
                                fontSize: '11px',
                                fontWeight: 800,
                                letterSpacing: '0.16em',
                                textTransform: 'uppercase',
                                cursor: 'pointer',
                                transition: 'transform 0.25s ease, background-color 0.25s ease',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#f2fde8';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#abee77';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            GET GROWTH AUDIT
                        </button>

                        <Link
                            to="/works"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '14px 30px',
                                borderRadius: '999px',
                                backgroundColor: 'rgba(8, 10, 7, 0.55)',
                                color: '#f2fde8',
                                border: '1px solid rgba(242, 253, 232, 0.28)',
                                fontSize: '11px',
                                fontWeight: 700,
                                letterSpacing: '0.16em',
                                textTransform: 'uppercase',
                                textDecoration: 'none',
                                transition: 'transform 0.25s ease, border-color 0.25s ease, color 0.25s ease',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = '#abee77';
                                e.currentTarget.style.color = '#abee77';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = 'rgba(242, 253, 232, 0.28)';
                                e.currentTarget.style.color = '#f2fde8';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            EXPLORE_WORKS
                        </Link>
                    </motion.div>

                    {/* Friction-Reducer Proof Microcopy */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.34 }}
                        style={{
                            marginTop: '16px',
                            fontSize: '10px',
                            fontWeight: 600,
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                            color: 'rgba(242, 253, 232, 0.5)',
                        }}
                    >
                        3+ Years Experience &bull; 4.8x Avg ROAS &bull; Server-Side Tracking
                    </motion.div>
                </div>

                {/* Right Column: Motion-Graphics Laptop & Decision Dashboard */}
                <HeroHoloScene />
            </div>

            {/* Bottom Full-Width Marquee Strip */}
            <div
                style={{
                    position: 'relative',
                    zIndex: 4,
                    width: '100%',
                    borderTop: '1px solid rgba(242, 253, 232, 0.14)',
                    backgroundColor: 'rgba(8, 10, 7, 0.78)',
                    overflow: 'hidden',
                    padding: 'clamp(10px, 1.6vw, 16px) 0',
                }}
            >
                <motion.div
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        width: 'max-content',
                        whiteSpace: 'nowrap',
                    }}
                >
                    {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                        <span
                            key={idx}
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                fontSize: 'clamp(1.75rem, 4.2vw, 3.6rem)',
                                fontWeight: 500,
                                letterSpacing: '-0.02em',
                                lineHeight: 1,
                                color: '#f2fde8',
                            }}
                        >
                            <span>{item}</span>
                            <span
                                style={{
                                    color: '#abee77',
                                    margin: '0 clamp(18px, 3vw, 36px)',
                                    fontWeight: 700,
                                }}
                            >
                                /
                            </span>
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
