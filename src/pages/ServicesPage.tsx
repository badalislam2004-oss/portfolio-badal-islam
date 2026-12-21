import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { servicesData } from '../data/services';

interface ServicesPageProps {
    theme: 'light' | 'dark';
}

const ServicesPage: React.FC<ServicesPageProps> = ({ theme }) => {
    const [activeCategory, setActiveCategory] = useState<'All' | 'Paid Acquisition' | 'Analytics & Tracking'>('All');

    useEffect(() => {
        document.title = 'Services | Md Badal Islam — Performance Marketing & Conversion Tracking';
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute(
                'content',
                'Explore Performance Marketing & Conversion Tracking services by Md Badal Islam: Google Ads, Meta Ads, TikTok Ads, GTM, GA4, Server-Side Tracking, and CRO.'
            );
        }
    }, []);

    const filteredServices = activeCategory === 'All'
        ? servicesData
        : servicesData.filter((s) => s.category === activeCategory);

    return (
        <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
                minHeight: '100vh',
                backgroundColor: 'var(--bg-color)',
                color: 'var(--text-color)',
                paddingTop: '140px'
            }}
        >
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(20px, 5vw, 48px) 100px' }}>
                {/* Header */}
                <div style={{ marginBottom: '56px' }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        marginBottom: '16px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        opacity: 0.6
                    }}>
                        <span style={{ width: '24px', height: '1px', backgroundColor: 'var(--accent-color)' }} />
                        <span>PERFORMANCE MARKETING &amp; TRACKING SERVICES</span>
                    </div>

                    <h1 style={{
                        fontFamily: 'var(--font-primary)',
                        fontSize: 'clamp(42px, 6.5vw, 76px)',
                        fontWeight: 700,
                        lineHeight: 0.96,
                        letterSpacing: '-0.03em',
                        margin: '0 0 20px 0',
                        textTransform: 'uppercase'
                    }}>
                        SERVICES &amp; <span style={{ color: 'var(--accent-color)' }}>SOLUTIONS.</span>
                    </h1>

                    <p style={{
                        maxWidth: '680px',
                        fontSize: 'clamp(15px, 1.8vw, 18px)',
                        lineHeight: 1.6,
                        opacity: 0.78,
                        margin: 0
                    }}>
                        End-to-end paid media management and server-side conversion tracking engineered to turn ad spend into predictable, measurable revenue.
                    </p>
                </div>

                {/* Category Filter */}
                <style>{`
                    .services-filter-btn:hover {
                        transform: translateY(-2px);
                        background-color: var(--accent-color) !important;
                        color: var(--accent-contrast) !important;
                        border-color: var(--accent-color) !important;
                        box-shadow: 0 6px 18px rgba(171, 238, 119, 0.28);
                    }
                `}</style>
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '10px',
                    marginBottom: '48px'
                }}>
                    {(['All', 'Paid Acquisition', 'Analytics & Tracking'] as const).map((cat) => {
                        const isActive = activeCategory === cat;
                        return (
                            <button
                                key={cat}
                                className="services-filter-btn"
                                onClick={() => setActiveCategory(cat)}
                                style={{
                                    padding: '10px 20px',
                                    borderRadius: '999px',
                                    border: `1px solid ${isActive ? 'var(--accent-color)' : 'var(--border-color)'}`,
                                    backgroundColor: isActive ? 'var(--accent-color)' : 'transparent',
                                    color: isActive ? (theme === 'dark' ? '#050806' : '#ffffff') : 'var(--text-color)',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '12px',
                                    letterSpacing: '0.08em',
                                    textTransform: 'uppercase',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'all 0.25s ease'
                                }}
                            >
                                {cat}
                            </button>
                        );
                    })}
                </div>

                {/* Services Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 360px), 1fr))',
                    gap: '24px'
                }}>
                    {filteredServices.map((service, idx) => (
                        <Link
                            key={service.slug}
                            to={`/services/${service.slug}`}
                            style={{ textDecoration: 'none', color: 'inherit', display: 'flex' }}
                        >
                            <motion.article
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.04, duration: 0.35 }}
                                whileHover={{ y: -4 }}
                                style={{
                                    width: '100%',
                                    padding: '28px',
                                    borderRadius: '18px',
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    gap: '20px',
                                    transition: 'border-color 0.25s ease, box-shadow 0.25s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = 'var(--accent-color)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = 'var(--border-color)';
                                }}
                            >
                                <div>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: '14px'
                                    }}>
                                        <span style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '11px',
                                            letterSpacing: '0.12em',
                                            textTransform: 'uppercase',
                                            color: 'var(--accent-color)',
                                            fontWeight: 600
                                        }}>
                                            {service.category}
                                        </span>
                                        <span aria-hidden="true" style={{ color: 'var(--accent-color)', fontSize: '18px', lineHeight: 1 }}>↗</span>
                                    </div>

                                    <h2 style={{
                                        fontFamily: 'var(--font-primary)',
                                        fontSize: '24px',
                                        fontWeight: 700,
                                        letterSpacing: '-0.02em',
                                        margin: '0 0 10px 0'
                                    }}>
                                        {service.title}
                                    </h2>

                                    <p style={{
                                        fontSize: '14px',
                                        lineHeight: 1.6,
                                        opacity: 0.75,
                                        margin: 0
                                    }}>
                                        {service.tagline}
                                    </p>
                                </div>

                                <div style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: '8px',
                                    paddingTop: '14px',
                                    borderTop: '1px solid var(--border-color)'
                                }}>
                                    {service.metrics.map((m) => (
                                        <span
                                            key={m.label}
                                            style={{
                                                fontFamily: 'var(--font-mono)',
                                                fontSize: '11px',
                                                padding: '4px 10px',
                                                borderRadius: '6px',
                                                backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                                                opacity: 0.85
                                            }}
                                        >
                                            {m.value}
                                        </span>
                                    ))}
                                </div>
                            </motion.article>
                        </Link>
                    ))}
                </div>
            </div>

        </motion.main>
    );
};

export default ServicesPage;
