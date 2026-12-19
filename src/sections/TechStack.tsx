import React from 'react';
import { motion } from 'framer-motion';

/* ─── Brand Icon SVG Helper ──────────────────────────────────────────────── */
type Skill = { name: string; color: string; renderIcon: () => React.ReactNode };

const BrandIcon = ({ color, path }: { color: string; path: string }) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={color} aria-hidden="true" style={{ display: 'block', flexShrink: 0 }}>
        <path d={path} />
    </svg>
);

const categories: { label: string; dir: number; items: Skill[] }[] = [
    {
        label: 'Meta & TikTok Ads',
        dir: -1,
        items: [
            {
                name: 'Meta Ads',
                color: '#0081FB',
                renderIcon: () => <BrandIcon color="#0081FB" path="M16.9 6.2c-1.9 0-3.3 1.4-4.9 3.6-1.6-2.2-3-3.6-4.9-3.6C4 6.2 2 8.7 2 12.1c0 3.3 1.9 5.7 4.7 5.7 1.8 0 3.1-1 4.6-3.2l.7-1 .7 1c1.5 2.2 2.8 3.2 4.6 3.2 2.8 0 4.7-2.4 4.7-5.7 0-3.4-2-5.9-5.1-5.9zm-10.2 9.4c-1.5 0-2.5-1.3-2.5-3.5 0-2.2 1-3.6 2.6-3.6 1.2 0 2.3 1.1 3.7 3.2l.5.8-.5.8c-1.4 2-2.5 2.3-3.8 2.3zm10.6 0c-1.3 0-2.4-.3-3.8-2.3l-.5-.8.5-.8c1.4-2.1 2.5-3.2 3.7-3.2 1.6 0 2.6 1.4 2.6 3.6 0 2.2-1 3.5-2.5 3.5z" />,
            },
            {
                name: 'Facebook Ads',
                color: '#1877F2',
                renderIcon: () => <BrandIcon color="#1877F2" path="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />,
            },
            {
                name: 'Instagram Ads',
                color: '#E4405F',
                renderIcon: () => <BrandIcon color="#E4405F" path="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />,
            },
            {
                name: 'TikTok Marketing',
                color: '#FE2C55',
                renderIcon: () => <BrandIcon color="#FE2C55" path="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />,
            },
            {
                name: 'Creative Testing',
                color: '#00C4CC',
                renderIcon: () => <BrandIcon color="#00C4CC" path="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 14.93V14h3.93A7 7 0 0 1 13 16.93zm0-4.93V7.07A7 7 0 0 1 16.93 12zm-2-4.93V12H7.07A7 7 0 0 1 11 7.07zM7.07 14H11v2.93A7 7 0 0 1 7.07 14z" />,
            },
        ],
    },
    {
        label: 'Google Ads & Search',
        dir: 1,
        items: [
            {
                name: 'Google Ads',
                color: '#4285F4',
                renderIcon: () => <BrandIcon color="#4285F4" path="M3.27 16.56l4.6-7.97a2.5 2.5 0 0 1 4.33 2.5l-4.6 7.97a2.5 2.5 0 0 1-4.33-2.5zm8.66-10.47a2.5 2.5 0 0 1 4.33 0l4.6 7.97a2.5 2.5 0 0 1-4.33 2.5l-4.6-7.97a2.5 2.5 0 0 1 0-2.5zM5.5 19a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />,
            },
            {
                name: 'Performance Max',
                color: '#FBBC05',
                renderIcon: () => <BrandIcon color="#FBBC05" path="M13 2L3 14h8l-1 8 11-12h-8l0-8z" />,
            },
            {
                name: 'YouTube Ads',
                color: '#FF0000',
                renderIcon: () => <BrandIcon color="#FF0000" path="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.44A2.75 2.75 0 0 0 2.42 7.19 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.44 7.64.44 7.64.44s5.93 0 7.64-.44a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81zM10 15.2V8.8l5.5 3.2-5.5 3.2z" />,
            },
            {
                name: 'Shopping Feeds',
                color: '#95BF47',
                renderIcon: () => <BrandIcon color="#95BF47" path="M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2zm6 16H6V8h2v2c0 .55.45 1 1 1s1-.45 1-1V8h4v2c0 .55.45 1 1 1s1-.45 1-1V8h2v12z" />,
            },
            {
                name: 'Search Strategy',
                color: '#FF642D',
                renderIcon: () => <BrandIcon color="#FF642D" path="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />,
            },
        ],
    },
    {
        label: 'Google Analytics',
        dir: -1,
        items: [
            {
                name: 'Google Analytics 4',
                color: '#E37400',
                renderIcon: () => <BrandIcon color="#E37400" path="M19 3h-2a2 2 0 0 0-2 2v14a2 2 0 0 0 4 0V5a2 2 0 0 0-2-2zm-7 6h-2a2 2 0 0 0-2 2v8a2 2 0 0 0 4 0v-8a2 2 0 0 0-2-2zm-7 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />,
            },
            {
                name: 'Looker Studio',
                color: '#4285F4',
                renderIcon: () => <BrandIcon color="#4285F4" path="M12 2a5 5 0 0 0-5 5c0 2.05 1.24 3.81 3 4.58V20a2 2 0 0 0 4 0v-8.42c1.76-.77 3-2.53 3-4.58a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" />,
            },
            {
                name: 'Attribution',
                color: '#FF7A59',
                renderIcon: () => <BrandIcon color="#FF7A59" path="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11A2.99 2.99 0 0 0 18 8a3 3 0 1 0-3-3c0 .24.04.47.09.7L8.04 9.81A2.99 2.99 0 0 0 6 9a3 3 0 1 0 0 6c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65a3 3 0 1 0 2.92-2.92z" />,
            },
            {
                name: 'eCommerce Funnels',
                color: '#635BFF',
                renderIcon: () => <BrandIcon color="#635BFF" path="M3 4h18l-7 8.5V19l-4 2v-8.5L3 4z" />,
            },
            {
                name: 'Data Insights',
                color: '#8B5CF6',
                renderIcon: () => <BrandIcon color="#8B5CF6" path="M3 13h2v8H3v-8zm4-4h2v12H7V9zm4-4h2v16h-2V5zm4 6h2v10h-2V11zm4-3h2v13h-2V8z" />,
            },
        ],
    },
    {
        label: 'Google Tracking',
        dir: 1,
        items: [
            {
                name: 'Google Tag Manager',
                color: '#246FDB',
                renderIcon: () => <BrandIcon color="#246FDB" path="M12 2L2 12l10 10 10-10L12 2zm0 3.4L18.6 12 12 18.6 5.4 12 12 5.4z" />,
            },
            {
                name: 'Server-Side CAPI',
                color: '#F38020',
                renderIcon: () => <BrandIcon color="#F38020" path="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.99 5.99 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />,
            },
            {
                name: 'Meta Pixel',
                color: '#0081FB',
                renderIcon: () => <BrandIcon color="#0081FB" path="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />,
            },
            {
                name: 'TikTok Events API',
                color: '#FF0050',
                renderIcon: () => <BrandIcon color="#FF0050" path="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />,
            },
            {
                name: 'Enhanced Conversions',
                color: '#34A853',
                renderIcon: () => <BrandIcon color="#34A853" path="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-1.2 14.2L6.6 12l1.4-1.4 2.8 2.8 5.2-5.2L17.4 9.6l-6.6 6.6z" />,
            },
        ],
    },
];

/* ─── SKILL PILL ──────────────────────────────────────────────────────────── */
const SkillPill = React.memo(({ skill }: { skill: Skill }) => (
    <span
        style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.04em',
            padding: '6px 14px',
            border: '1px solid var(--border-color)',
            borderRadius: '999px',
            backgroundColor: 'rgba(var(--text-color-rgb), 0.04)',
            flexShrink: 0,
            whiteSpace: 'nowrap',
        }}
    >
        {skill.renderIcon()}
        {skill.name}
    </span>
));

/* ─── MARQUEE ROW ─────────────────────────────────────────────────────────── */
const SkillRow = React.memo(({ category, index }: { category: typeof categories[0], index: number }) => {
    // Repeat items to ensure full width coverage on all screens
    const repeatedItems = [...category.items, ...category.items, ...category.items, ...category.items, ...category.items, ...category.items];
    const duration = 25 + index * 5;

    return (
        <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={{
                display: 'flex',
                alignItems: 'center',
                borderTop: '1px solid var(--border-color)',
                overflow: 'hidden',
                position: 'relative',
                width: '100%'
            }}
        >
            <div style={{
                flexShrink: 0,
                width: 'clamp(130px, 16vw, 210px)',
                padding: '1.2rem 1.2rem 1.2rem 0',
                borderRight: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-color)',
                zIndex: 5,
                display: 'flex',
                alignItems: 'center'
            }}>
                <span style={{ fontSize: 'clamp(10px, 1vw, 12px)', fontWeight: 800, letterSpacing: '0.14em', color: 'var(--accent-color)', opacity: 1, textTransform: 'uppercase', display: 'block' }}>
                    {category.label}
                </span>
            </div>

            <div style={{ flex: 1, overflow: 'hidden', position: 'relative', padding: '0.9rem 0' }}>
                <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '40px', background: 'linear-gradient(to right, var(--bg-color), transparent)', zIndex: 2 }} />
                <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '40px', background: 'linear-gradient(to left, var(--bg-color), transparent)', zIndex: 2 }} />

                <motion.div
                    animate={{ x: category.dir === -1 ? ['0%', '-50%'] : ['-50%', '0%'] }}
                    transition={{ duration, repeat: Infinity, ease: 'linear' }}
                    style={{ display: 'flex', gap: '10px', willChange: 'transform' }}
                >
                    {repeatedItems.map((skill, i) => (
                        <SkillPill key={`${skill.name}-${i}`} skill={skill} />
                    ))}
                </motion.div>
            </div>
        </motion.div>
    );
});

/* ─── MAIN SECTION ────────────────────────────────────────────────────────── */
const TechStack: React.FC = React.memo(() => {
    return (
        <section id="stack" style={{ backgroundColor: 'var(--bg-color)', position: 'relative', zIndex: 2 }}>
            <style>{`
              [data-theme="dark"] #stack img { filter: brightness(0) saturate(0%) invert(1); opacity: 0.65; }
              [data-theme="light"] #stack img { filter: brightness(0) saturate(0%) invert(0); opacity: 0.55; }
            `}</style>

            <div className="container">
                {/* ── Header ──────────────────────────────────────── */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
                    flexWrap: 'wrap',
                    gap: '2rem'
                }}>
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}
                        >
                            <div style={{ width: '28px', height: '1px', backgroundColor: 'var(--accent-color)' }} />
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.3em', opacity: 0.4, textTransform: 'uppercase' }}>
                                03 / ARCHITECTURE
                            </span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                            style={{
                                fontSize: 'clamp(2.2rem, 7vw, 5rem)',
                                fontWeight: 900,
                                lineHeight: 0.85,
                                letterSpacing: '-0.05em',
                                opacity: 0.7,
                                margin: 0,
                                textTransform: 'uppercase',
                            }}
                        >
                            Tech<br />
                            <span style={{ color: 'var(--accent-color)' }}>Stack.</span>
                        </motion.h2>
                    </div>

                    {/* ── Stats moved to top right ── */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        style={{
                            display: 'flex',
                            gap: 'clamp(2rem, 4vw, 4rem)',
                            flexWrap: 'wrap',
                            paddingBottom: '0.5rem'
                        }}
                    >
                        {[
                            ['50+', 'Tools'],
                            ['100%', 'Performance'],
                            ['4.9s', 'Load Avg'],
                        ].map(([val, label]) => (
                            <div key={label} style={{ textAlign: 'right' }}>
                                <div style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--accent-color)', lineHeight: 1 }}>
                                    {val}
                                </div>
                                <div style={{ fontSize: '8px', fontWeight: 700, letterSpacing: '0.15em', opacity: 0.3, textTransform: 'uppercase', marginTop: '4px' }}>
                                    {label}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                <div style={{ borderBottom: '1px solid var(--border-color)' }}>
                    {categories.map((cat, i) => (
                        <SkillRow key={cat.label} category={cat} index={i} />
                    ))}
                </div>
            </div >
        </section >
    );
});

export default TechStack;
