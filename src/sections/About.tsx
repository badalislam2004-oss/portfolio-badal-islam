import React, { useRef, useEffect, useState, type MouseEvent } from 'react';
import { motion, useTransform, useMotionValue, animate, useInView } from 'framer-motion';

const IconDiscovery = () => (
    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.circle
            cx="11" cy="11" r="7"
            stroke="currentColor" strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        <motion.path
            d="M20 20L16 16"
            stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
        />
    </svg>
);

const IconArchitecture = () => (
    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.rect
            x="3" y="3" width="18" height="18" rx="2"
            stroke="currentColor" strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        <motion.path
            d="M3 9H21M9 21V3"
            stroke="currentColor" strokeWidth="1.2" strokeDasharray="1 3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.4 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
        />
    </svg>
);

const IconEngineering = () => (
    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.path
            d="M16 18L22 12L16 6"
            stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeInOut" }}
        />
        <motion.path
            d="M8 6L2 12L8 18"
            stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeInOut" }}
        />
        <motion.path
            d="M13 4L11 20"
            stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
        />
    </svg>
);

const IconOptimization = () => (
    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.path
            d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
            stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0, fill: "rgba(171, 238, 119, 0)" }}
            whileInView={{ pathLength: 1, fill: "rgba(171, 238, 119, 0)" }}
            viewport={{ once: true }}
            whileHover={{ fill: "rgba(171, 238, 119, 0.25)" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
        />
    </svg>
);

const StatCounter = ({ value, label, index }: { value: string, label: string, index: number }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });

    const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
    const suffix = value.replace(/[0-9.]/g, '');

    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => {
        if (suffix === 'M') {
            return latest.toFixed(1) + suffix;
        }
        return Math.floor(latest).toString().padStart(2, '0') + suffix;
    });

    useEffect(() => {
        if (isInView) {
            animate(count, numericValue, {
                duration: 2,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1]
            });
        }
    }, [isInView, numericValue, count, index]);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            style={{ textAlign: 'center' }}
        >
            <motion.div
                style={{
                    fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                    fontWeight: 800,
                    color: 'var(--accent-color)',
                    lineHeight: 1,
                    marginBottom: '1rem'
                }}
            >
                {rounded}
            </motion.div>
            <div style={{
                fontSize: '10px',
                letterSpacing: '0.2rem',
                textTransform: 'uppercase',
                opacity: 0.5,
                fontWeight: 600
            }}>
                {label}
            </div>
        </motion.div>
    );
};

interface ProcessCardProps {
    step: any;
}

const ProcessCard: React.FC<ProcessCardProps> = ({ step }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseEnter = (e: MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setHoverPos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
        setIsHovered(true);
    };

    const handleMouseLeave = (e: MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setHoverPos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
        setIsHovered(false);
    };

    const textContent = (color: string) => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: 'auto' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: color }}>{step.title}</h3>
            <p style={{ fontSize: '14px', lineHeight: 1.7, opacity: 0.6, fontWeight: 300, color: color }}>{step.desc}</p>
        </div>
    );

    return (
        <motion.div
            ref={cardRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onTouchStart={() => setIsHovered(true)}
            onTouchEnd={() => setIsHovered(false)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
                backgroundColor: 'var(--bg-color)',
                cursor: 'pointer',
                position: 'relative',
                zIndex: 1,
                overflow: 'hidden',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                padding: 'clamp(2.5rem, 5vw, 3.5rem) clamp(1.5rem, 5vw, 2.5rem)',
                boxSizing: 'border-box',
                borderRight: '1px solid var(--border-color)',
                borderBottom: '1px solid var(--border-color)',
            }}
        >
            {/* Identity Layer */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem', position: 'relative', zIndex: 4 }}>
                <motion.span
                    animate={{ color: isHovered ? 'var(--bg-color)' : 'var(--accent-color)' }}
                    transition={{ duration: 0.4 }}
                    style={{ fontSize: '12px', fontWeight: 800, opacity: 0.8 }}
                >
                    {step.id}
                </motion.span>
                <motion.div
                    animate={{ color: isHovered ? 'var(--bg-color)' : 'var(--text-color)' }}
                    transition={{ duration: 0.4 }}
                    style={{ opacity: 0.8 }}
                >
                    {step.icon}
                </motion.div>
            </div>

            {/* Standard Text Layer */}
            {textContent('var(--text-color)')}

            {/* Refill Text Layer */}
            <motion.div
                initial={false}
                animate={{
                    clipPath: isHovered
                        ? `circle(150% at var(--x) var(--y))`
                        : `circle(0% at var(--x) var(--y))`
                }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'var(--text-color)',
                    padding: 'clamp(2.5rem, 5vw, 3.5rem) clamp(1.5rem, 5vw, 2.5rem)',
                    zIndex: 2,
                    pointerEvents: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    '--x': `${hoverPos.x}px`,
                    '--y': `${hoverPos.y}px`
                } as any}
            >
                <div style={{ height: 'calc(12px + 1.5rem + 42px)', marginBottom: '2.5rem' }} />
                {textContent('var(--bg-color)')}
            </motion.div>
        </motion.div>
    );
};

const AnimatedHeading = ({ text }: { text: string }) => {
    const words = text.split(" ");

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 25,
                stiffness: 100,
            } as any,
        },
        hidden: {
            opacity: 0,
            y: 50,
            transition: {
                type: "spring",
                damping: 25,
                stiffness: 100,
            } as any,
        },
    };

    return (
        <motion.h2
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            style={{
                fontSize: 'clamp(2.2rem, 8vw, 5rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                textTransform: 'uppercase',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.15em',
                wordBreak: 'break-word',
                overflowWrap: 'break-word'
            }}
        >
            {words.map((word, index) => {
                const lowerWord = word.toLowerCase();
                const isHighlighted = lowerWord.includes("vibe") || lowerWord.includes("rigor") || lowerWord.includes("code") || lowerWord.includes("algorithmic");
                return (
                    <span key={index} style={{ overflow: 'hidden', display: 'inline-block', maxWidth: '100%', wordBreak: 'break-word' }}>
                        <motion.span
                            variants={child}
                            style={{
                                display: 'inline-block',
                                maxWidth: '100%',
                                color: isHighlighted ? 'var(--accent-color)' : 'inherit'
                            }}
                        >
                            {word}
                        </motion.span>
                    </span>
                );
            })}
        </motion.h2>
    );
};

interface AboutProps {
    theme?: 'light' | 'dark';
    showMethodology?: boolean;
    showStats?: boolean;
}

const About: React.FC<AboutProps> = ({ showMethodology = true, showStats = true }) => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 40, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1] as any
            }
        }
    };

    const processSteps = [
        { id: '01', title: 'DISCOVERY', desc: 'Deep diving into business goals, user needs, and technical constraints to map the path forward.', icon: <IconDiscovery /> },
        { id: '02', title: 'ARCHITECTURE', desc: 'Designing scalable systems and intuitive interfaces that bridge the gap between code and design.', icon: <IconArchitecture /> },
        { id: '03', title: 'ENGINEERING', desc: 'Building with precision using React, TypeScript, and Framer Motion for a seamless digital experience.', icon: <IconEngineering /> },
        { id: '04', title: 'OPTIMIZATION', desc: 'Refining every pixel and line of code for maximum performance and global scalability.', icon: <IconOptimization /> }
    ];

    return (
        <section
            id="about"
            style={{
                backgroundColor: 'var(--bg-color)',
                color: 'var(--text-color)',
                position: 'relative',
                zIndex: 2,
                width: '100%',
                boxSizing: 'border-box'
            }}
        >
            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                {/* Intro Narrative Section */}
                <div className="about-grid">
                    {/* Left Side: Bold Label & Sticky Statement */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={containerVariants}
                        className="about-sticky-side"
                    >
                        <motion.span
                            variants={itemVariants}
                            style={{
                                fontSize: '10px',
                                letterSpacing: '0.4em',
                                textTransform: 'uppercase',
                                fontWeight: 600,
                                display: 'block',
                                marginBottom: '1.2rem',
                                opacity: 0.6
                            }}
                        >
                            01 / THE ARCHITECT
                        </motion.span>

                        <AnimatedHeading text="Merging Algorithmic Rigor with Vibe Code." />
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={containerVariants}
                        className="about-content-side"
                    >

                        {/* Portrait Image Integration */}
                        <motion.div
                            variants={itemVariants}
                            className="about-portrait-wrapper"
                            style={{
                                display: 'flex',
                                alignItems: 'flex-end',
                                justifyContent: 'center',
                                backgroundColor: 'transparent',
                            }}
                        >
                            {/* Deep Corporate Sulu Studio Center Glow (fades smoothly to transparent before edges) */}
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'var(--portrait-glow)',
                                pointerEvents: 'none',
                                zIndex: 0
                            }} />

                            <motion.img
                                src="/badal-portrait.webp"
                                alt="Md Badal Islam Portrait"
                                loading="lazy"
                                initial={{ opacity: 0, scale: 1.02 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                                style={{
                                    position: 'relative',
                                    zIndex: 1,
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'contain',
                                    objectPosition: 'bottom center',
                                    WebkitMaskImage: 'linear-gradient(to bottom, #000 88%, transparent 100%)',
                                    maskImage: 'linear-gradient(to bottom, #000 88%, transparent 100%)',
                                }}
                            />
                        </motion.div>

                        {/* Bio Heading & Paragraphs */}
                        <motion.h3
                            variants={itemVariants}
                            style={{
                                fontSize: 'clamp(1.35rem, 2.2vw, 1.9rem)',
                                fontWeight: 400,
                                lineHeight: 1.35,
                                marginBottom: '1.5rem',
                                color: 'var(--text-color)',
                            }}
                        >
                            I&rsquo;m <strong style={{ fontWeight: 700 }}>Md. Badal Islam</strong>, a Digital Marketing and Conversion Tracking Specialist.
                        </motion.h3>

                        <motion.div
                            variants={itemVariants}
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1rem',
                                fontSize: 'clamp(0.95rem, 1.15vw, 1.05rem)',
                                fontWeight: 300,
                                lineHeight: 1.7,
                                color: 'var(--text-color)',
                                opacity: 0.85,
                                marginBottom: '2.2rem',
                            }}
                        >
                            <p style={{ margin: 0 }}>
                                I am <strong style={{ color: 'var(--accent-color)', fontWeight: 700 }}>Md Badal Islam</strong>, a Performance Marketing &amp; Analytics Specialist with <strong style={{ color: 'var(--accent-color)', fontWeight: 600 }}>3+ years of hands-on experience</strong>. I bridge the gap between high-converting creative strategy and precision data engineering across <strong style={{ fontWeight: 600 }}>Meta Ads, Google Ads &amp; TikTok Marketing</strong>.
                            </p>
                            <p style={{ margin: 0 }}>
                                Equipped with deep expertise in <strong style={{ fontWeight: 600 }}>Google Analytics (GA4) &amp; Server-Side Google Tracking</strong>, my mission is to turn ad spend into predictable, scalable revenue. I eliminate tracking blind spots and build profitable growth engines.
                            </p>
                            <p style={{ margin: 0 }}>
                                I&rsquo;m based in Bangladesh and help businesses get more from their advertising budgets with practical campaign planning, reliable conversion tracking, and ongoing optimization.
                            </p>
                            <p style={{ margin: 0 }}>
                                Every campaign starts with the business goals and the people it needs to reach. I help shape a suitable strategy, keep an eye on results, and look for practical ways to improve efficiency.
                            </p>
                            <p style={{ margin: 0 }}>
                                Good decisions depend on trustworthy measurement. I use Google Tag Manager (GTM), Google Analytics 4 (GA4), Google Ads conversion tracking, and Meta tracking tools to show what&rsquo;s happening across campaigns and guide the next steps.
                            </p>
                            <p style={{ margin: 0 }}>
                                I&rsquo;m especially interested in performance marketing, paid media, conversion tracking, and marketing analytics. I enjoy working with business owners, agencies, and marketing teams on Google Ads, Meta Ads, lead generation, and E-commerce campaigns.
                            </p>
                        </motion.div>

                        {/* 2x2 Highlight Cards */}
                        <motion.div
                            variants={itemVariants}
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                                gap: '1rem',
                                width: '100%',
                                marginBottom: '2rem',
                            }}
                        >
                            {[
                                { title: 'Specialty', desc: 'Digital marketing & conversion tracking' },
                                { title: 'Campaigns', desc: 'Google Ads, Meta Ads, lead generation & E-commerce' },
                                { title: 'Measurement', desc: 'GTM, GA4, Google Ads conversion tracking & Meta' },
                                { title: 'Approach', desc: 'Strategic, data-driven campaign improvement' },
                            ].map((card) => (
                                <div
                                    key={card.title}
                                    style={{
                                        padding: '1.15rem 1.25rem',
                                        borderRadius: '10px',
                                        border: '1px solid var(--border-color)',
                                        backgroundColor: 'rgba(var(--text-color-rgb), 0.03)',
                                    }}
                                >
                                    <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--accent-color)', marginBottom: '0.4rem' }}>
                                        {card.title}
                                    </div>
                                    <div style={{ fontSize: '13px', lineHeight: 1.5, opacity: 0.85 }}>
                                        {card.desc}
                                    </div>
                                </div>
                            ))}
                        </motion.div>

                        <motion.div variants={itemVariants} style={{ marginBottom: '2.5rem' }}>
                            <a
                                href="https://www.linkedin.com/in/Badalhossain1278"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '12px 24px',
                                    borderRadius: '10px',
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: 'rgba(var(--text-color-rgb), 0.04)',
                                    color: 'var(--text-color)',
                                    fontSize: '13px',
                                    fontWeight: 700,
                                    textDecoration: 'none',
                                    transition: 'border-color 0.25s ease, color 0.25s ease',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = 'var(--accent-color)';
                                    e.currentTarget.style.color = 'var(--accent-color)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = 'var(--border-color)';
                                    e.currentTarget.style.color = 'var(--text-color)';
                                }}
                            >
                                View my LinkedIn
                            </a>
                        </motion.div>

                        <motion.div
                            variants={itemVariants}
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                                gap: '2rem',
                                width: '100%'
                            }}
                        >
                            <div>
                                <h4 style={{ fontSize: '11px', fontWeight: 600, marginBottom: '1rem', opacity: 0.9, letterSpacing: '0.1em' }}>EXPERTISE</h4>
                                <ul style={{ listStyle: 'none', padding: 0, fontSize: '13px', opacity: 0.7, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                                    <li>WP PLUGIN ARCHITECTURE</li>
                                    <li>SYSTEM CORE (C/C++, JAVA)</li>
                                    <li>MODERN WEB ECOSYSTEMS</li>
                                    <li>ULTRA AI AUTOMATION</li>
                                </ul>
                            </div>
                            <div>
                                <h4 style={{ fontSize: '11px', fontWeight: 600, marginBottom: '1rem', opacity: 0.9, letterSpacing: '0.1em' }}>FOCUS</h4>
                                <ul style={{ listStyle: 'none', padding: 0, fontSize: '13px', opacity: 0.7, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                                    <li>SCALABLE ENGINES</li>
                                    <li>BSc CSE RIGOR</li>
                                    <li>INDUSTRIAL DESIGN</li>
                                    <li>GROWTH LOOPS</li>
                                </ul>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Key Stats Section */}
                {showStats && (
                    <div className="about-stats-container" style={{ marginTop: '8rem', marginBottom: '6rem', width: '100%' }}>
                        <div className="about-stats-grid">
                            {[
                                { label: 'Years Experience', value: '03+' },
                                { label: 'Efficiency Gain', value: '45%' },
                                { label: 'Codebase Lines', value: '1.2M' },
                                { label: 'Growth Surge', value: '250%' }
                            ].map((stat, index) => (
                                <StatCounter key={stat.label} value={stat.value} label={stat.label} index={index} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Working Methodology Section */}
                {showMethodology && (
                    <div style={{ marginTop: '5rem', width: '100%' }}>
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 0.4 }}
                            viewport={{ once: true }}
                            style={{
                                fontSize: '10px',
                                letterSpacing: '0.4em',
                                textTransform: 'uppercase',
                                fontWeight: 600,
                                display: 'block',
                                marginBottom: '4rem',
                                textAlign: 'center'
                            }}
                        >
                            Working Methodology
                        </motion.span>

                        <div className="about-process-grid" style={{ borderTop: '1px solid var(--border-color)', borderLeft: '1px solid var(--border-color)' }}>
                            {processSteps.map((step) => (
                                <ProcessCard key={step.id} step={step} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section >
    );
};

export default About;
