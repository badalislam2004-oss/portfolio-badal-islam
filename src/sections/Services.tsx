import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ServicesProps {
    theme: 'light' | 'dark';
}

const services = [
    {
        num: '01',
        title: 'GOOGLE ADS & SEARCH',
        tag: 'Paid Search',
        description: 'Capturing high-intent demand with precision Search, Shopping, and Performance Max campaigns engineered for maximum ROAS and lower CPA.',
        tools: ['Google Ads', 'Search', 'Performance Max', 'Shopping Ads', 'YouTube Ads'],
        hoverBg: 'linear-gradient(135deg, rgba(130, 194, 42, 0.16), rgba(130, 194, 42, 0.06))',
        hoverBorder: 'var(--accent-color)',
    },
    {
        num: '02',
        title: 'META & TIKTOK ADS',
        tag: 'Paid Social',
        description: 'Scaling high-ROAS paid social campaigns across Meta (Facebook & Instagram) and TikTok. Creative testing, audience architecture, and full-funnel conversion scaling.',
        tools: ['Meta Ads', 'TikTok Ads', 'CBO / ABO', 'Creative Testing', 'Retargeting'],
        hoverBg: 'linear-gradient(135deg, rgba(130, 194, 42, 0.16), rgba(130, 194, 42, 0.06))',
        hoverBorder: 'var(--accent-color)',
    },
    {
        num: '03',
        title: 'ENHANCED WEBSITE TRACKING SETUP',
        tag: 'Measurement',
        description: 'Bulletproof client-side and server-side conversion tracking. Fixing iOS14+ data loss with GTM, Meta CAPI, TikTok Events API, and Enhanced Conversions.',
        tools: ['Google Tag Manager', 'Server-Side GTM', 'Meta CAPI', 'Enhanced Conversions', 'TikTok Pixel'],
        hoverBg: 'linear-gradient(135deg, rgba(130, 194, 42, 0.16), rgba(130, 194, 42, 0.06))',
        hoverBorder: 'var(--accent-color)',
    },
    {
        num: '04',
        title: 'GOOGLE ANALYTICS (GA4)',
        tag: 'Data & Insights',
        description: 'Transforming raw traffic into actionable revenue intelligence. Custom GA4 eCommerce funnels, attribution modeling, and Looker Studio executive dashboards.',
        tools: ['Google Analytics 4', 'Looker Studio', 'Funnel Analysis', 'Attribution', 'Cohorts'],
        hoverBg: 'linear-gradient(135deg, rgba(130, 194, 42, 0.16), rgba(130, 194, 42, 0.06))',
        hoverBorder: 'var(--accent-color)',
    },
];

const Services: React.FC<ServicesProps> = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeService = services[activeIndex];

    return (
        <section id="services" style={{ backgroundColor: 'var(--bg-color)', position: 'relative', zIndex: 2 }}>
            <div className="container">

                {/* ── Section Header ──────────────────────────────────────── */}
                <div style={{ marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}
                    >
                        <div style={{ width: '28px', height: '1px', backgroundColor: 'var(--accent-color)' }} />
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.3em', opacity: 0.7, textTransform: 'uppercase' }}>
                            02 / CAPABILITIES
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)',
                            fontWeight: 800,
                            lineHeight: 1.05,
                            letterSpacing: '-0.04em',
                            textTransform: 'uppercase',
                            margin: 0,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'flex-start',
                            gap: '4px',
                        }}
                    >
                        <span style={{
                            backgroundColor: 'var(--accent-color)',
                            color: '#0A0D08',
                            padding: '0.04em 0.22em',
                            display: 'inline-block',
                        }}>
                            Precision
                        </span>
                        <span style={{
                            backgroundColor: 'var(--accent-color)',
                            color: '#0A0D08',
                            padding: '0.04em 0.22em',
                            display: 'inline-block',
                        }}>
                            Dynamics.
                        </span>
                    </motion.h2>
                </div>

                {/* ── DESKTOP/TABLET INTERACTIVE LAYOUT ────────────────────────────── */}
                <motion.div
                    className="services-desktop-layout"
                    whileHover={{
                        y: -3,
                        borderColor: activeService.hoverBorder,
                        boxShadow: '0 16px 40px rgba(130, 194, 42, 0.16)',
                    }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    style={{
                        border: '1px solid var(--border-color)',
                        backgroundColor: 'var(--bg-color)',
                    }}
                >
                    {/* BIG CARD (Detail Focus) */}
                    <motion.div
                        whileHover={{
                            background: activeService.hoverBg,
                        }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        style={{
                            padding: 'clamp(2.5rem, 5vw, 4.5rem)',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            minHeight: '340px',
                        }}
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                style={{ maxWidth: '680px', zIndex: 2, width: '100%' }}
                            >
                                <span style={{
                                    fontSize: '10px',
                                    fontWeight: 800,
                                    backgroundColor: 'var(--accent-color)',
                                    color: '#0A0D08',
                                    letterSpacing: '0.15em',
                                    textTransform: 'uppercase',
                                    display: 'inline-block',
                                    padding: '4px 10px',
                                    marginBottom: '1.25rem'
                                }}>
                                    {activeService.tag} // {activeService.num}
                                </span>

                                <h3 style={{
                                    fontSize: 'clamp(1.8rem, 3.8vw, 3.1rem)',
                                    fontWeight: 800,
                                    lineHeight: 1.05,
                                    margin: '0 0 1.1rem',
                                    letterSpacing: '-0.03em',
                                    textTransform: 'uppercase'
                                }}>
                                    {activeService.title}
                                </h3>

                                <p style={{
                                    fontSize: '1rem',
                                    lineHeight: 1.65,
                                    opacity: 0.72,
                                    fontWeight: 400,
                                    maxWidth: '600px',
                                    margin: '0 0 2rem'
                                }}>
                                    {activeService.description}
                                </p>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                                    {activeService.tools.map(tool => (
                                        <motion.span
                                            key={tool}
                                            whileHover={{
                                                y: -2,
                                                scale: 1.05,
                                                borderColor: 'var(--accent-color)',
                                                color: 'var(--accent-color)',
                                                backgroundColor: 'rgba(130, 194, 42, 0.12)',
                                                opacity: 1,
                                            }}
                                            transition={{ duration: 0.18, ease: 'easeOut' }}
                                            style={{
                                                fontSize: '10px',
                                                fontWeight: 800,
                                                opacity: 0.75,
                                                letterSpacing: '0.12em',
                                                border: '1px solid var(--border-color)',
                                                padding: '6px 14px',
                                                textTransform: 'uppercase',
                                                cursor: 'pointer',
                                                display: 'inline-block',
                                            }}
                                        >
                                            {tool}
                                        </motion.span>
                                    ))}
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Right Side Watermark + Action Link */}
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'flex-end',
                            justifyContent: 'flex-end',
                            alignSelf: 'flex-end',
                            zIndex: 2,
                            position: 'relative',
                        }}>
                            <div style={{
                                fontSize: 'clamp(5.5rem, 11vw, 9.5rem)',
                                fontWeight: 900,
                                opacity: 0.05,
                                lineHeight: 0.85,
                                pointerEvents: 'none',
                                userSelect: 'none',
                                marginBottom: '-0.5rem',
                            }}>
                                {activeService.num}
                            </div>
                            <motion.a
                                href="#contact"
                                whileHover={{ x: 4, scale: 1.03 }}
                                transition={{ duration: 0.18, ease: 'easeOut' }}
                                style={{
                                    fontSize: '10px',
                                    fontWeight: 800,
                                    letterSpacing: '0.15em',
                                    color: 'var(--accent-color)',
                                    textTransform: 'uppercase',
                                    textDecoration: 'none',
                                    whiteSpace: 'nowrap',
                                    display: 'inline-block',
                                }}
                            >
                                VIEW SERVICE DETAILS ↗
                            </motion.a>
                        </div>
                    </motion.div>

                    {/* SELECTOR GRID (4 Separate Clickable Boxes) */}
                </motion.div>

                <div
                    className="services-desktop-layout"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '1rem',
                        marginTop: '1.25rem',
                    }}
                >
                        {services.map((service, index) => {
                            const isActive = activeIndex === index;
                            return (
                                <motion.div
                                    key={service.num}
                                    onClick={() => setActiveIndex(index)}
                                    animate={{
                                        backgroundColor: isActive ? 'rgba(130, 194, 42, 0.14)' : 'rgba(0, 0, 0, 0)',
                                        borderColor: isActive ? 'var(--accent-color)' : 'var(--border-color)',
                                    }}
                                    whileHover={{
                                        y: -3,
                                        backgroundColor: 'rgba(130, 194, 42, 0.16)',
                                        borderColor: 'var(--accent-color)',
                                        boxShadow: '0 8px 24px rgba(130, 194, 42, 0.12)',
                                    }}
                                    transition={{ duration: 0.2, ease: 'easeOut' }}
                                    style={{
                                        padding: '1.5rem 1.75rem',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                        gap: '0.5rem',
                                        border: '1px solid var(--border-color)',
                                        boxShadow: isActive ? 'inset 0 -3px 0 var(--accent-color)' : 'none',
                                    }}
                                >
                                    <span style={{
                                        fontSize: '10px',
                                        fontWeight: 800,
                                        color: isActive ? 'var(--accent-color)' : 'var(--text-color)',
                                        opacity: isActive ? 1 : 0.35,
                                        letterSpacing: '0.1em',
                                    }}>
                                        {service.num}
                                    </span>
                                    <h4 style={{
                                        fontSize: '0.85rem',
                                        fontWeight: 800,
                                        margin: 0,
                                        lineHeight: 1.25,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.02em',
                                        opacity: isActive ? 1 : 0.65,
                                    }}>
                                        {service.title}
                                    </h4>
                                </motion.div>
                            );
                        })}
                </div>

                {/* ── MOBILE FULLY OPEN LAYOUT ────────────────────────────── */}
                <div className="services-mobile-layout" style={{ display: 'none', flexDirection: 'column', gap: '2rem' }}>
                    {services.map((service) => (
                        <div
                            key={service.num}
                            style={{
                                backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                padding: '2.5rem 1.5rem',
                                borderLeft: '3px solid var(--accent-color)',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                        >
                            <span style={{
                                fontSize: '10px',
                                fontWeight: 800,
                                color: 'var(--accent-color)',
                                letterSpacing: '0.2rem',
                                textTransform: 'uppercase',
                                display: 'block',
                                marginBottom: '1rem'
                            }}>
                                {service.tag} // {service.num}
                            </span>

                            <h3 style={{
                                fontSize: '1.8rem',
                                fontWeight: 800,
                                lineHeight: 1.1,
                                margin: '0 0 1.2rem',
                                textTransform: 'uppercase',
                                letterSpacing: '-0.02em'
                            }}>
                                {service.title}
                            </h3>

                            <p style={{
                                fontSize: '1rem',
                                lineHeight: 1.6,
                                opacity: 0.6,
                                fontWeight: 300,
                                marginBottom: '2rem'
                            }}>
                                {service.description}
                            </p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                                {service.tools.map(tool => (
                                    <span key={tool} style={{
                                        fontSize: '8px',
                                        fontWeight: 800,
                                        opacity: 0.4,
                                        letterSpacing: '0.1em',
                                        border: '1px solid var(--border-color)',
                                        padding: '4px 10px',
                                        textTransform: 'uppercase'
                                    }}>
                                        {tool}
                                    </span>
                                ))}
                            </div>

                            {/* Faded background number */}
                            <div style={{
                                position: 'absolute',
                                right: '-5%',
                                bottom: '-5%',
                                fontSize: '100px',
                                fontWeight: 900,
                                opacity: 0.02,
                                lineHeight: 1,
                                pointerEvents: 'none'
                            }}>
                                {service.num}
                            </div>
                        </div>
                    ))}
                </div>

                <style>{`
                    @media (max-width: 768px) {
                        .services-desktop-layout { display: none !important; }
                        .services-mobile-layout { display: flex !important; }
                    }
                `}</style>

            </div>
        </section>
    );
};

export default Services;
