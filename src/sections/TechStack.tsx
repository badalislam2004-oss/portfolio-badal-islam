import React from 'react';
import { motion } from 'framer-motion';

/* ─── Authentic Multi-Color Brand SVG Logos ───────────────────────────────── */
type Skill = { name: string; renderIcon: () => React.ReactNode };

const MetaLogo = () => (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <defs>
            <linearGradient id="metaGrad" x1="2" y1="12" x2="22" y2="12" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0064E0" />
                <stop offset="50%" stopColor="#0081FB" />
                <stop offset="100%" stopColor="#00B2FF" />
            </linearGradient>
        </defs>
        <path
            d="M16.9 6.2c-1.9 0-3.3 1.4-4.9 3.6-1.6-2.2-3-3.6-4.9-3.6C4 6.2 2 8.7 2 12.1c0 3.3 1.9 5.7 4.7 5.7 1.8 0 3.1-1 4.6-3.2l.7-1 .7 1c1.5 2.2 2.8 3.2 4.6 3.2 2.8 0 4.7-2.4 4.7-5.7 0-3.4-2-5.9-5.1-5.9zm-10.2 9.4c-1.5 0-2.5-1.3-2.5-3.5 0-2.2 1-3.6 2.6-3.6 1.2 0 2.3 1.1 3.7 3.2l.5.8-.5.8c-1.4 2-2.5 2.3-3.8 2.3zm10.6 0c-1.3 0-2.4-.3-3.8-2.3l-.5-.8.5-.8c1.4-2.1 2.5-3.2 3.7-3.2 1.6 0 2.6 1.4 2.6 3.6 0 2.2-1 3.5-2.5 3.5z"
            fill="url(#metaGrad)"
        />
    </svg>
);

const FacebookLogo = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#1877F2" />
        <path
            d="M15.12 12.76l.44-2.89h-2.77V7.99c0-.79.39-1.56 1.63-1.56h1.26V3.97s-1.15-.2-2.24-.2c-2.29 0-3.78 1.39-3.78 3.89v2.21H7.12v2.89h2.54v6.99a10.1 10.1 0 0 0 3.13 0v-6.99h2.33z"
            fill="#FFFFFF"
        />
    </svg>
);

const InstagramLogo = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <defs>
            <linearGradient id="igGrad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FD5949" />
                <stop offset="50%" stopColor="#D6249F" />
                <stop offset="100%" stopColor="#285AEB" />
            </linearGradient>
        </defs>
        <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#igGrad)" />
        <circle cx="12" cy="12" r="4.2" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
        <circle cx="17.2" cy="6.8" r="1.2" fill="#FFFFFF" />
    </svg>
);

const TikTokLogo = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <path
            d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"
            fill="#25F4EE"
            transform="translate(-0.7,-0.5)"
        />
        <path
            d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"
            fill="#FE2C55"
            transform="translate(0.7,0.5)"
        />
        <path
            d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"
            fill="currentColor"
        />
    </svg>
);

const GoogleLogo = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.2-1 2.3-2 3v2.5h3.3c1.9-1.8 3-4.4 3-7.3z" fill="#4285F4" />
        <path d="M12 22c2.7 0 5-.9 6.7-2.5l-3.3-2.5c-.9.6-2.1 1-3.4 1-2.6 0-4.9-1.8-5.7-4.2H2.9v2.6C4.6 19.8 8 22 12 22z" fill="#34A853" />
        <path d="M6.3 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8V7.6H2.9C2.3 8.9 2 10.4 2 12s.3 3.1.9 4.4l3.4-2.6z" fill="#FBBC05" />
        <path d="M12 6c1.5 0 2.8.5 3.9 1.5l2.9-2.9C17 2.9 14.7 2 12 2 8 2 4.6 4.2 2.9 7.6l3.4 2.6C7.1 7.8 9.4 6 12 6z" fill="#EA4335" />
    </svg>
);

const GoogleAdsLogo = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.27 16.56l4.6-7.97a2.5 2.5 0 0 1 4.33 2.5l-4.6 7.97a2.5 2.5 0 0 1-4.33-2.5z" fill="#FBBC05" />
        <path d="M11.93 6.09a2.5 2.5 0 0 1 4.33 0l4.6 7.97a2.5 2.5 0 0 1-4.33 2.5l-4.6-7.97a2.5 2.5 0 0 1 0-2.5z" fill="#4285F4" />
        <circle cx="5.4" cy="17.8" r="2.5" fill="#34A853" />
    </svg>
);

const YouTubeLogo = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <path
            d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.44A2.75 2.75 0 0 0 2.42 7.19 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.44 7.64.44 7.64.44s5.93 0 7.64-.44a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81z"
            fill="#FF0000"
        />
        <path d="M10 15.2V8.8l5.5 3.2-5.5 3.2z" fill="#FFFFFF" />
    </svg>
);

const GA4Logo = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="15" y="3" width="4.5" height="18" rx="2.25" fill="#E37400" />
        <rect x="9.5" y="9" width="4.5" height="12" rx="2.25" fill="#F9AB00" />
        <circle cx="6.25" cy="18.75" r="2.25" fill="#F9AB00" />
    </svg>
);

const GTMLogo = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2L2 12l5 5 10-10-5-5z" fill="#8AB4F8" />
        <path d="M12 22l10-10-5-5-10 10 5 5z" fill="#4285F4" />
        <circle cx="12" cy="12" r="2.8" fill="#246FDB" />
    </svg>
);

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
            { name: 'Meta Ads', renderIcon: MetaLogo },
            { name: 'Facebook Ads', renderIcon: FacebookLogo },
            { name: 'Instagram Ads', renderIcon: InstagramLogo },
            { name: 'TikTok Marketing', renderIcon: TikTokLogo },
            {
                name: 'Creative Testing',
                renderIcon: () => <BrandIcon color="#00C4CC" path="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 14.93V14h3.93A7 7 0 0 1 13 16.93zm0-4.93V7.07A7 7 0 0 1 16.93 12zm-2-4.93V12H7.07A7 7 0 0 1 11 7.07zM7.07 14H11v2.93A7 7 0 0 1 7.07 14z" />,
            },
        ],
    },
    {
        label: 'Google Ads & Search',
        dir: 1,
        items: [
            { name: 'Google Ads', renderIcon: GoogleAdsLogo },
            { name: 'Performance Max', renderIcon: GoogleLogo },
            { name: 'YouTube Ads', renderIcon: YouTubeLogo },
            {
                name: 'Shopping Feeds',
                renderIcon: () => <BrandIcon color="#95BF47" path="M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2zm6 16H6V8h2v2c0 .55.45 1 1 1s1-.45 1-1V8h4v2c0 .55.45 1 1 1s1-.45 1-1V8h2v12z" />,
            },
            {
                name: 'Search Strategy',
                renderIcon: () => <BrandIcon color="#FF642D" path="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />,
            },
        ],
    },
    {
        label: 'Google Analytics',
        dir: -1,
        items: [
            { name: 'Google Analytics 4', renderIcon: GA4Logo },
            {
                name: 'Looker Studio',
                renderIcon: () => <BrandIcon color="#4285F4" path="M12 2a5 5 0 0 0-5 5c0 2.05 1.24 3.81 3 4.58V20a2 2 0 0 0 4 0v-8.42c1.76-.77 3-2.53 3-4.58a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" />,
            },
            {
                name: 'Attribution',
                renderIcon: () => <BrandIcon color="#FF7A59" path="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11A2.99 2.99 0 0 0 18 8a3 3 0 1 0-3-3c0 .24.04.47.09.7L8.04 9.81A2.99 2.99 0 0 0 6 9a3 3 0 1 0 0 6c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65a3 3 0 1 0 2.92-2.92z" />,
            },
            {
                name: 'eCommerce Funnels',
                renderIcon: () => <BrandIcon color="#635BFF" path="M3 4h18l-7 8.5V19l-4 2v-8.5L3 4z" />,
            },
            {
                name: 'Data Insights',
                renderIcon: () => <BrandIcon color="#8B5CF6" path="M3 13h2v8H3v-8zm4-4h2v12H7V9zm4-4h2v16h-2V5zm4 6h2v10h-2V11zm4-3h2v13h-2V8z" />,
            },
        ],
    },
    {
        label: 'Conversions Tracking',
        dir: 1,
        items: [
            { name: 'Google Tag Manager', renderIcon: GTMLogo },
            {
                name: 'Server-Side CAPI',
                renderIcon: () => <BrandIcon color="#F38020" path="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.99 5.99 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />,
            },
            { name: 'Meta Pixel', renderIcon: MetaLogo },
            { name: 'TikTok Events API', renderIcon: TikTokLogo },
            { name: 'Enhanced Conversions', renderIcon: GoogleLogo },
        ],
    },
];

/* ─── SKILL PILL ──────────────────────────────────────────────────────────── */
const SkillPill = React.memo(({ skill }: { skill: Skill }) => (
    <motion.span
        whileHover={{
            y: -2,
            scale: 1.04,
            borderColor: 'var(--accent-color)',
            backgroundColor: 'var(--accent-color)',
            color: '#0A0D08',
            boxShadow: '0 6px 16px rgba(130, 194, 42, 0.25)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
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
            cursor: 'pointer',
        }}
    >
        {skill.renderIcon()}
        {skill.name}
    </motion.span>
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
