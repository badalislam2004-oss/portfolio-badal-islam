import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface FooterProps {
    theme: 'light' | 'dark';
}

const Footer: React.FC<FooterProps> = () => {
    const footerRef = useRef<HTMLElement>(null);


    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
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

    const gridTitleStyle: React.CSSProperties = {
        fontSize: '15px',
        fontWeight: 900,
        color: 'var(--accent-color)',
        opacity: 1,
        marginBottom: '1.5rem',
        letterSpacing: '0.15em',
    };

    const socialIcons = [
        { name: 'Facebook', url: 'https://www.facebook.com/mdbadalislams', icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path> },
        { name: 'LinkedIn', url: 'https://www.linkedin.com/in/mdbadalislam/', icon: <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>, extra: <><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></> },
        { name: 'GitHub', url: 'https://github.com/badalislam2004-oss', icon: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.44 5.44 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path> }
    ];

    return (
        <footer
            ref={footerRef}
            className="footer-section"
            style={{
                backgroundColor: 'var(--bg-color)',
                color: 'var(--text-color)',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'hidden',
                paddingTop: 'var(--section-py)',
                zIndex: 10
            }}
        >
            {/* Background Noise/Texture */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                opacity: 0.03,
                pointerEvents: 'none',
                backgroundImage: `url('https://www.transparenttextures.com/patterns/asfalt-dark.png')`,
                zIndex: -1
            }} />

            {/* Massive Background Text Watermark */}
            <motion.div
                className="footer-watermark"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.05 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] as any }}
                viewport={{ once: false, amount: 0.2 }}
                style={{
                    position: 'absolute',
                    top: '72%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    bottom: 'auto',
                    width: '100%',
                    textAlign: 'center',
                    fontSize: 'clamp(5rem, 14vw, 14rem)',
                    fontWeight: 900,
                    color: 'var(--text-color)',
                    lineHeight: 0.85,
                    letterSpacing: '-0.04em',
                    pointerEvents: 'none',
                    whiteSpace: 'nowrap',
                    textTransform: 'uppercase',
                    userSelect: 'none',
                    zIndex: 0
                }}
            >
                BADAL ISLAM
            </motion.div>

            <div className="container" style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                justifyContent: 'space-between',
                position: 'relative',
                zIndex: 1
            }}>
                {/* Top Section - Bold Call to Action */}
                <motion.div
                    className="footer-top-section"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.3 }}
                    variants={containerVariants}
                    style={{
                        position: 'relative',
                        zIndex: 1
                    }}
                >
                    {/* Mobile Logo Branding */}
                    <motion.div
                        className="footer-mobile-logo"
                        variants={itemVariants}
                    >
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', fontWeight: 900, fontSize: '1.25rem', letterSpacing: '-0.04em', textTransform: 'uppercase' }}>
                            <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                                <rect width="32" height="32" rx="7" fill="var(--sulu-900, #2b5017)" />
                                <path d="M9 22L15 16L19 19L24 10" stroke="var(--sulu-300, #abee77)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M20 10H24V14" stroke="var(--sulu-300, #abee77)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span>Badal Islam<span style={{ color: 'var(--accent-color)' }}>.</span></span>
                        </div>
                    </motion.div>

                    <div className="footer-content-wrapper">
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'inherit',
                            flex: 1
                        }}>
                            <motion.span
                                className="footer-available"
                                variants={itemVariants}
                            >
                                Available for new opportunities
                            </motion.span>

                            <motion.h2
                                className="footer-headline"
                                variants={itemVariants}
                            >
                                Let's Build<br />
                                Something <span style={{ color: 'var(--accent-color)' }}>Great</span>.
                            </motion.h2>

                            <motion.div
                                className="footer-email-container"
                                variants={itemVariants}
                            >
                                <a
                                    href="mailto:info.badalislam@gmail.com"
                                    style={{
                                        fontSize: 'clamp(1.1rem, 2.4vw, 1.75rem)',
                                        color: 'var(--text-color)',
                                        textDecoration: 'none',
                                        fontWeight: 600,
                                        borderBottom: '2px solid var(--accent-color)',
                                        paddingBottom: '0.4rem',
                                        display: 'inline-block',
                                        transition: 'color 0.3s ease'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-color)'}
                                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-color)'}
                                >
                                    info.badalislam@gmail.com
                                </a>
                            </motion.div>
                        </div>

                        <motion.div
                            className="footer-desktop-logo"
                            variants={itemVariants}
                            style={{
                                opacity: 1,
                                marginRight: '0',
                                marginBottom: '0'
                            }}
                        >
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', fontWeight: 900, fontSize: '1.15rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                                <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                                    <rect width="32" height="32" rx="6" fill="var(--accent-color)" />
                                    <path d="M9 22L15 16L19 19L24 10" stroke="#070a06" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M20 10H24V14" stroke="#070a06" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span style={{ width: '1px', height: '14px', backgroundColor: 'var(--border-color)' }} />
                                <span>BADAL ISLAM</span>
                            </div>
                        </motion.div>
                    </div>
                    <div style={{ width: '100%', height: '1px', backgroundColor: 'var(--border-color)', marginTop: '2.5rem' }} />
                </motion.div>

                {/* Middle Section - Secondary Navigation / Socials */}
                <motion.div
                    className="footer-grid"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.2 }}
                    variants={containerVariants}
                    style={{
                        position: 'relative',
                        zIndex: 1
                    }}
                >
                    <motion.div className="footer-grid-item" variants={itemVariants}>
                        <h4 className="footer-grid-title" style={gridTitleStyle}>SERVICES</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', opacity: 0.9, alignItems: 'inherit' }}>
                            {[
                                { label: 'Google Ads', path: '/services/google-ads-management' },
                                { label: 'Meta Ads', path: '/services/meta-ads-management' },
                                { label: 'TikTok Ads', path: '/services/tiktok-ads-marketing' },
                                { label: 'Conversion Tracking', path: '/services/website-conversion-tracking' },
                                { label: 'Server-Side Tracking', path: '/services/website-conversion-tracking' },
                                { label: 'Google Tag Manager', path: '/services/google-tag-manager-setup' },
                                { label: 'Google Analytics', path: '/services/google-analytics-ga4' },
                            ].map((s) => (
                                <Link
                                    key={s.label}
                                    to={s.path}
                                    style={{
                                        fontSize: '14px',
                                        fontWeight: 400,
                                        textDecoration: 'none',
                                        color: 'inherit',
                                        display: 'inline-block',
                                        transition: 'transform 0.2s ease, color 0.2s ease',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.color = 'var(--accent-color)';
                                        e.currentTarget.style.transform = 'translateX(4px)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.color = 'inherit';
                                        e.currentTarget.style.transform = 'translateX(0)';
                                    }}
                                >
                                    {s.label}
                                </Link>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div className="footer-grid-item" variants={itemVariants}>
                        <h4 className="footer-grid-title" style={gridTitleStyle}>NAVIGATION</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', alignItems: 'inherit' }}>
                            {[
                                { label: 'Home', path: '/' },
                                { label: 'My Works', path: '/works' },
                                { label: 'About Us', path: '/about' },
                                { label: 'Skills', path: '/skills' },
                                { label: 'Contact', path: '/contact' }
                            ].map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    style={{
                                        color: 'var(--text-color)',
                                        textDecoration: 'none',
                                        fontSize: '14px',
                                        width: 'fit-content',
                                        fontWeight: 400,
                                        display: 'flex',
                                        alignItems: 'center',
                                        transition: 'all 0.3s ease'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.color = 'var(--accent-color)';
                                        e.currentTarget.style.paddingLeft = '6px';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.color = 'var(--text-color)';
                                        e.currentTarget.style.paddingLeft = '0';
                                    }}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div className="footer-grid-item" variants={itemVariants}>
                        <h4 className="footer-grid-title" style={gridTitleStyle}>CONNECT</h4>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'row',
                            gap: '1rem',
                            alignItems: 'center',
                            justifyContent: 'inherit'
                        }}>
                            {socialIcons.map((social) => (
                                <motion.a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    title={social.name}
                                    whileHover={{ scale: 1.1, color: 'var(--accent-color)' }}
                                    style={{
                                        color: 'var(--text-color)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        transition: 'color 0.3s ease'
                                    }}
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                        {social.icon}
                                        {social.extra}
                                    </svg>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div className="footer-grid-item" variants={itemVariants}>
                        <h4 className="footer-grid-title" style={gridTitleStyle}>OFFICE</h4>
                        <p style={{ fontSize: '14px', opacity: 0.9, lineHeight: 1.6 }}>
                            Dhaka, Bangladesh<br />
                            Remote Globally<br />
                            GMT+6
                        </p>
                    </motion.div>
                </motion.div>

                {/* Bottom Section - Legal & Credits */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2rem',
                        position: 'relative',
                        zIndex: 1,
                        alignItems: 'inherit'
                    }}
                >
                    <div style={{
                        height: '1px',
                        width: '100%',
                        backgroundColor: 'var(--border-color)',
                        opacity: 1,
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        {/* Static Footer Border Line */}
                        <div
                            style={{
                                position: 'absolute',
                                left: 0,
                                top: 0,
                                height: '100%',
                                width: '100%',
                                backgroundColor: 'var(--border-color)',
                                opacity: 1
                            }}
                        />
                    </div>

                    <div className="footer-bottom-info">
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1.2rem',
                            flexDirection: 'row'
                        }}>

                            <div style={{ opacity: 0.4, fontSize: '10px', letterSpacing: '0.05em' }}>
                                @2026 Badal Islam. ALL RIGHTS RESERVED.
                            </div>
                        </div>

                        <div style={{
                            display: 'flex',
                            flexDirection: 'row',
                            gap: '1.5rem',
                            opacity: 0.4,
                            fontSize: '10px',
                            letterSpacing: '0.1em'
                        }}>
                            <span>DEVELOPED WITH CREATIVITY</span>
                            <span>DHAKA // 18:25</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;
