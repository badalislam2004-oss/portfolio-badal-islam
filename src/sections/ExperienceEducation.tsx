import React from 'react';
import { motion } from 'framer-motion';

/* ─── DATA ─────────────────────────────────────────────────────────────────── */
const experience = [
    {
        period: 'Aug 2026 – Present',
        title: 'Digital Marketing Expert',
        org: 'KODEVIO LIMITED · Full-time',
        location: 'Dhaka 1205, Bangladesh · On-site',
        description:
            'Plan and execute digital marketing campaigns to promote company products and services, driving measurable growth across B2C and B2B channels.',
        tags: ['Google Ads', 'Meta Ads', 'TikTok Ads', 'Lead Generation', 'E-Commerce', 'Strategy Development', 'Brand Awareness', 'Local Services'],
        current: true,
    },
    {
        period: 'May 2025 – Jul 2026',
        title: 'Digital Marketing Expert',
        org: 'SOFTVENCE AGENCY · Full-time',
        location: 'Dhaka, Bangladesh · On-site',
        description:
            'Led client project analysis, audience & creative testing, and full-funnel marketing strategy execution for international B2C and B2B clients.',
        tags: ['Google Ads', 'Meta Ads', 'TikTok Ads', 'Lead Generation', 'E-Commerce', 'Strategy Development', 'Brand Awareness', 'Local Services'],
        current: false,
    },
    {
        period: 'Mar 2024 – Apr 2025',
        title: 'Meta Ads Expert',
        org: 'SCALEUP ADS AGENCY · Full-time',
        location: 'Mohakhali, Dhaka, Bangladesh · On-site',
        description:
            'Managed client project analysis, ad testing, and high-converting Meta Ads & paid media strategies for B2C and B2B growth.',
        tags: ['Google Ads', 'Meta Ads', 'TikTok Ads', 'Lead Generation', 'E-Commerce', 'Brand Awareness', 'Local Services'],
        current: false,
    },
    {
        period: 'Sep 2023 – Feb 2024',
        title: 'Digital Marketing Executive',
        org: 'ESHIKHON.COM - ইশিখন.কম · Internship',
        location: 'Dhaka, Bangladesh · Remote',
        description:
            'Executed B2C and B2B digital marketing campaigns, audience research, and performance tracking across paid and organic channels.',
        tags: ['Google Ads', 'TikTok Ads', 'Lead Generation', 'Strategy Development', 'Brand Awareness', 'Local Services'],
        current: false,
    },
];

const education = [
    {
        period: 'Certified',
        title: 'Web Analytics Mastery with Server-side Tracking',
        org: 'Skilluper',
        location: 'Online Certification',
        description:
            'Advanced web analytics implementation, server-side tagging architecture, and accurate conversion measurement.',
        tags: ['Server-Side Tracking', 'Web Analytics', 'GA4 & GTM', 'Enhanced Tracking Setup', 'Website Conversion Tracking'],
        current: true,
    },
    {
        period: 'Certified',
        title: 'AI-Driven Google Ads Mastery',
        org: 'Skilluper',
        location: 'Online Certification',
        description:
            'AI-powered Google Ads campaign structuring, automated bidding strategies, and high-ROAS search & Performance Max optimization.',
        tags: ['Google Ads', 'AI Optimization', 'PPC', 'P-Max Campaign (Standard & Feed Only)', 'YouTube Ads', 'Display Ads', 'Search Ads', 'Demand Gen Ads'],
        current: false,
    },
    {
        period: 'Issued May 2024',
        title: 'Complete Digital Marketing',
        org: 'eShikhon.com - ইশিখন.কম',
        location: 'Credential ID: 4310105-4113603-132672',
        description:
            'Comprehensive digital marketing certification covering Google PPC, Enhanced Conversion Tracking via GTM & GA4, and multi-channel paid media.',
        tags: ['Google PPC', 'GTM & GA4', 'Digital Marketing', 'Google Ads', 'TikTok Ads', 'Lead Generation', 'E-Commerce', 'Strategy Development', 'Brand Awareness', 'Local Services'],
        current: false,
    },
    {
        period: 'Issued Jan 2020 – Jun 2020',
        title: 'Database Programming',
        org: 'Bangladesh Technical Education Board',
        location: 'Credential ID: 3000669125',
        description:
            'Technical board certification in database programming, structured data management, and analytical fundamentals.',
        tags: ['Database', 'Technical Board', 'Analytics'],
        current: false,
    },
];

/* ─── TIMELINE ENTRY ──────────────────────────────────────────────────────── */
const TimelineEntry = ({
    item,
    index,
    isLast,
}: {
    item: typeof experience[0];
    index: number;
    isLast: boolean;
}) => {

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.55, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', gap: '0', position: 'relative' }}
        >
            {/* Rail + dot */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '28px', flexShrink: 0 }}>
                {/* Dot */}
                <div
                    style={{
                        width: item.current ? '10px' : '7px',
                        height: item.current ? '10px' : '7px',
                        borderRadius: '50%',
                        backgroundColor: item.current ? 'var(--accent-color)' : 'var(--border-color)',
                        border: item.current ? '2px solid var(--accent-color)' : '1.5px solid var(--border-color)',
                        flexShrink: 0,
                        marginTop: '3px',
                        boxShadow: item.current ? '0 0 0 3px rgba(var(--accent-color-rgb, 171, 238, 119), 0.18)' : 'none',
                        zIndex: 1,
                        position: 'relative',
                    }}
                />
                {/* Rail */}
                {!isLast && (
                    <div
                        style={{
                            flex: 1,
                            width: '1px',
                            backgroundColor: 'var(--border-color)',
                            marginTop: '6px',
                        }}
                    />
                )}
            </div>

            {/* Content */}
            <div
                style={{
                    flex: 1,
                    paddingLeft: '1rem',
                    paddingBottom: isLast ? '2rem' : '2.75rem',
                }}
            >
                {/* Period */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.45rem' }}>
                    <span
                        style={{
                            fontSize: '10px',
                            fontWeight: 800,
                            letterSpacing: '0.2em',
                            color: item.current ? 'var(--accent-color)' : 'var(--text-color)',
                            opacity: item.current ? 1 : 0.4,
                            textTransform: 'uppercase',
                        }}
                    >
                        {item.period}
                    </span>

                    {item.current && (
                        <span
                            style={{
                                fontSize: '6.5px',
                                fontWeight: 900,
                                letterSpacing: '0.15em',
                                color: '#fff',
                                backgroundColor: 'var(--accent-color)',
                                padding: '2px 6px',
                                borderRadius: '0',
                                textTransform: 'uppercase',
                            }}
                        >
                            Current
                        </span>
                    )}
                </div>

                {/* Title */}
                <h3
                    style={{
                        fontSize: 'clamp(1.05rem, 1.4vw, 1.25rem)',
                        fontWeight: 700,
                        letterSpacing: '-0.01em',
                        margin: '0 0 0.25rem',
                        lineHeight: 1.25,
                    }}
                >
                    {item.title}
                </h3>

                {/* Org + location */}
                <div
                    style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        opacity: 0.55,
                        letterSpacing: '0.07em',
                        marginBottom: '0.8rem',
                    }}
                >
                    {item.org}
                    <span style={{ opacity: 0.5, margin: '0 5px' }}>·</span>
                    {item.location}
                </div>

                {/* Description — always visible but truncatable */}
                <p
                    style={{
                        fontSize: 'clamp(0.9rem, 1.05vw, 0.98rem)',
                        fontWeight: 300,
                        lineHeight: 1.75,
                        opacity: 0.72,
                        margin: '0 0 0.95rem',
                    }}
                >
                    {item.description}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {item.tags.map((tag) => (
                        <motion.span
                            key={tag}
                            whileHover={{
                                y: -2,
                                scale: 1.05,
                                borderColor: 'var(--accent-color)',
                                color: 'var(--accent-color)',
                                backgroundColor: 'rgba(130, 194, 42, 0.12)',
                                boxShadow: '0 4px 12px rgba(130, 194, 42, 0.18)',
                                opacity: 1,
                            }}
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                            style={{
                                fontSize: '9px',
                                fontWeight: 900,
                                letterSpacing: '0.12em',
                                padding: '4px 10px',
                                border: '1px solid var(--border-color)',
                                borderRadius: '0',
                                opacity: 0.85,
                                textTransform: 'uppercase',
                                cursor: 'pointer',
                                display: 'inline-block',
                            }}
                        >
                            {tag}
                        </motion.span>
                    ))}
                </div>
            </div>
        </motion.div >
    );
};

/* ─── MAIN SECTION ────────────────────────────────────────────────────────── */
const ExperienceEducation: React.FC = () => {
    return (
        <section
            id="experience"
            style={{
                backgroundColor: 'var(--bg-color)',
                position: 'relative',
                zIndex: 2,
            }}
        >
            <div className="container">

                {/* ── Header ──────────────────────────────────────── */}
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)',
                        flexWrap: 'wrap',
                        gap: '1.5rem',
                    }}
                >
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}
                        >
                            <div style={{ width: '28px', height: '1px', backgroundColor: 'var(--accent-color)' }} />
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.3em', opacity: 0.7, textTransform: 'uppercase' }}>
                                06 / CHRONICLES
                            </span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                            style={{
                                fontSize: 'clamp(2.2rem, 6vw, 5rem)',
                                fontWeight: 800,
                                lineHeight: 0.9,
                                letterSpacing: '-0.04em',
                                textTransform: 'uppercase',
                                margin: 0,
                            }}
                        >
                            Experience &amp;<br />
                            <span style={{ color: 'var(--accent-color)' }}>Certifications.</span>
                        </motion.h2>
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.18 }}
                        style={{
                            fontSize: 'clamp(0.85rem, 1.1vw, 1rem)',
                            fontWeight: 300,
                            lineHeight: 1.7,
                            opacity: 0.4,
                            maxWidth: '260px',
                            alignSelf: 'flex-end',
                            margin: 0,
                        }}
                    >
                        3+ years of scaling brands with data-driven Meta, Google & TikTok Ads, GA4, and Server-Side Conversion Tracking.
                    </motion.p>
                </div>

                {/* ── Two-column timeline ──────────────────────────── */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
                        gap: 'clamp(3rem, 6vw, 6rem)',
                        alignItems: 'start',
                    }}
                >
                    {/* EXPERIENCE column */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -12 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                marginBottom: '2rem',
                                paddingBottom: '1rem',
                                borderBottom: '1px solid var(--border-color)',
                            }}
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" strokeWidth="2">
                                <rect x="2" y="7" width="20" height="14" rx="2" />
                                <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
                            </svg>
                            <span style={{ fontSize: '9px', fontWeight: 900, letterSpacing: '0.25em', opacity: 0.5, textTransform: 'uppercase' }}>
                                Work Experience
                            </span>
                            <span style={{ fontSize: '8px', fontWeight: 800, color: 'var(--accent-color)', marginLeft: 'auto', opacity: 0.6 }}>
                                {experience.length} roles
                            </span>
                        </motion.div>

                        {experience.map((item, i) => (
                            <TimelineEntry
                                key={i}
                                item={item}
                                index={i}
                                isLast={i === experience.length - 1}
                            />
                        ))}
                    </div>

                    {/* EDUCATION column */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: 12 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                marginBottom: '2rem',
                                paddingBottom: '1rem',
                                borderBottom: '1px solid var(--border-color)',
                            }}
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" strokeWidth="2">
                                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                                <path d="M6 12v5c3 3 9 3 12 0v-5" />
                            </svg>
                            <span style={{ fontSize: '9px', fontWeight: 900, letterSpacing: '0.25em', opacity: 0.5, textTransform: 'uppercase' }}>
                                Licenses &amp; Certifications
                            </span>
                            <span style={{ fontSize: '8px', fontWeight: 800, color: 'var(--accent-color)', marginLeft: 'auto', opacity: 0.6 }}>
                                {education.length} entries
                            </span>
                        </motion.div>

                        {education.map((item, i) => (
                            <TimelineEntry
                                key={i}
                                item={item}
                                index={i}
                                isLast={i === education.length - 1}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExperienceEducation;
