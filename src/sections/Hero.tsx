import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroEarthCanvas from '../components/HeroEarthCanvas';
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
                height: '100svh',
                minHeight: '620px',
                backgroundColor: '#080a07',
                color: '#f2fde8',
                '--bg-color': '#080a07',
                '--text-color': '#f2fde8',
                '--text-color-rgb': '242, 253, 232',
                '--accent-color': '#abee77',
                paddingTop: 'var(--header-height)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                overflow: 'hidden',
                userSelect: 'none',
            } as React.CSSProperties}
        >
            {/* Atmospheric Cosmic Background Lighting & Top-Right Sun Vibe */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                        'radial-gradient(circle at 92% 8%, rgba(255, 224, 140, 0.30) 0%, rgba(255, 185, 80, 0.12) 20%, rgba(171, 238, 119, 0.05) 42%, transparent 68%), radial-gradient(circle at 72% 48%, rgba(112, 184, 255, 0.12) 0%, rgba(14, 59, 110, 0.22) 38%, #060805 85%)',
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
                        'repeating-linear-gradient(to bottom, rgba(242, 253, 232, 0.025) 0px, rgba(242, 253, 232, 0.025) 1px, transparent 1px, transparent 3px)',
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
            />

            {/* Right-aligned 3D Sulu Planet + Concentric Rings + Orbiting Satellite */}
            <HeroEarthCanvas isWhiteTheme={false} />

            {/* Subtle left-side readability vignette on mobile/desktop */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                        'radial-gradient(circle at 20% 50%, rgba(8, 10, 7, 0.72) 0%, rgba(8, 10, 7, 0.25) 55%, transparent 80%)',
                    pointerEvents: 'none',
                    zIndex: 2,
                }}
            />

            {/* Main Left-Aligned Hero Content */}
            <div
                className="container"
                style={{
                    position: 'relative',
                    zIndex: 4,
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    paddingTop: 'clamp(16px, 3vw, 32px)',
                    paddingBottom: 'clamp(16px, 3vw, 32px)',
                }}
            >
                <div style={{ maxWidth: '640px' }}>
                    {/* Status Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: HERO_EASE }}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            marginBottom: 'clamp(1rem, 2.2vw, 1.5rem)',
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
                                color: 'rgba(242, 253, 232, 0.72)',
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
                            fontSize: 'clamp(2.35rem, 5.2vw, 4.3rem)',
                            fontWeight: 600,
                            lineHeight: 1.03,
                            letterSpacing: '-0.03em',
                            textTransform: 'uppercase',
                            margin: '0 0 clamp(1.1rem, 2.5vw, 1.75rem)',
                            color: '#f2fde8',
                        }}
                    >
                        PERFORMANCE MARKETER
                        <br />
                        <span style={{ color: '#abee77' }}>&amp; DIGITAL GROWTH</span>
                        <br />
                        ARCHITECT.
                    </motion.h1>

                    {/* Concise Bio */}
                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.16, ease: HERO_EASE }}
                        style={{
                            fontSize: 'clamp(0.92rem, 1.2vw, 1.04rem)',
                            lineHeight: 1.65,
                            fontWeight: 300,
                            color: 'rgba(242, 253, 232, 0.78)',
                            maxWidth: '520px',
                            margin: '0 0 clamp(1.6rem, 3vw, 2.25rem)',
                        }}
                    >
                        I am <strong style={{ color: '#f2fde8', fontWeight: 600 }}>Md Badal Islam</strong>, a Performance Marketing &amp; Analytics Specialist based in Dhaka, Bangladesh, available remotely worldwide. With 3+ years of experience, I scale brands through Meta Ads, Google Ads, GA4, Server-Side Tracking, and TikTok Marketing.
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
                        <Link
                            to="/works"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '14px 30px',
                                borderRadius: '999px',
                                backgroundColor: '#f2fde8',
                                color: '#080a07',
                                fontSize: '11px',
                                fontWeight: 800,
                                letterSpacing: '0.16em',
                                textTransform: 'uppercase',
                                textDecoration: 'none',
                                transition: 'transform 0.25s ease, background-color 0.25s ease',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#abee77';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#f2fde8';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            EXPLORE_WORKS
                        </Link>

                        <button
                            type="button"
                            onClick={scrollToContact}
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
                                cursor: 'pointer',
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
                            START_MISSION
                        </button>
                    </motion.div>
                </div>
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
