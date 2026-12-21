import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle, { type ThemeToggleOrigin } from './ThemeToggle';

interface HeaderProps {
    onOpenMenu: () => void;
    isOpen: boolean;
    theme: 'light' | 'dark';
    onToggleTheme: (origin?: ThemeToggleOrigin) => void;
    isInverted?: boolean;
}

const HEADER_EASE = [0.16, 1, 0.3, 1] as const;

const Header: React.FC<HeaderProps> = ({ onOpenMenu, isOpen, theme, onToggleTheme, isInverted }) => {
    const location = useLocation();
    const isHome = location.pathname === '/';

    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const evaluateHeader = () => {
            const y = Math.max(0, window.scrollY || 0);
            setIsScrolled(y > 16);
        };

        const rafId = requestAnimationFrame(evaluateHeader);

        window.addEventListener('scroll', evaluateHeader, { passive: true });
        window.addEventListener('resize', evaluateHeader, { passive: true });

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('scroll', evaluateHeader);
            window.removeEventListener('resize', evaluateHeader);
        };
    }, [location.pathname]);

    const shouldShow = !isInverted;
    const showStickyBackdrop = !isOpen && isScrolled;
    const headerTextColor = 'var(--text-color)';
    const headerAccentColor = 'var(--accent-color)';
    const headerBg = isOpen
        ? 'transparent'
        : showStickyBackdrop
            ? 'var(--header-bg)'
            : isHome
                ? 'transparent'
                : 'var(--bg-color)';

    return (
        <motion.header
            role="banner"
            initial={{ opacity: 0, y: -20 }}
            animate={{
                opacity: shouldShow ? 1 : 0,
                y: shouldShow ? 0 : '-100%',
            }}
            transition={{ duration: 0.42, ease: HEADER_EASE }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 600,
                pointerEvents: 'none',
                color: headerTextColor,
            }}
        >
            <div
                style={{
                    width: '100%',
                    height: 'var(--header-height)',
                    padding: '0 var(--section-px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: headerBg,
                    backdropFilter: showStickyBackdrop ? 'blur(14px)' : 'none',
                    WebkitBackdropFilter: showStickyBackdrop ? 'blur(14px)' : 'none',
                    borderBottom: showStickyBackdrop
                        ? '1px solid var(--border-color)'
                        : '1px solid transparent',
                    transition:
                        'background-color 0.38s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.38s cubic-bezier(0.16, 1, 0.3, 1)',
                    pointerEvents: shouldShow ? 'auto' : 'none',
                }}
            >
                {/* Left: Logo */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
                    <Link
                        to="/"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '10px',
                            width: 'fit-content',
                            textDecoration: 'none',
                            color: headerTextColor,
                            fontWeight: 900,
                            fontSize: 'clamp(1.15rem, 2vw, 1.55rem)',
                            letterSpacing: '0.02em',
                            textTransform: 'uppercase',
                            cursor: 'pointer',
                        }}
                        aria-label="Go to homepage"
                        className="header-logo"
                    >
                        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
                            <rect width="32" height="32" rx="7" fill="var(--sulu-900, #2b5017)" />
                            <path d="M9 22L15 16L19 19L24 10" stroke={headerAccentColor} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M20 10H24V14" stroke={headerAccentColor} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                            <span>BADAL ISLAM</span>
                            <span style={{ color: headerAccentColor }}>.</span>
                        </span>
                    </Link>
                </div>

                {/* Right Area: Controls */}
                <div
                    className="header-controls"
                    style={{
                        pointerEvents: shouldShow ? 'auto' : 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        gap: 'clamp(10px, 3vw, 20px)',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(8px, 2vw, 16px)' }}>
                        <ThemeToggle theme={theme} onToggle={onToggleTheme} />

                        <motion.div
                            className="header-menu-button"
                            onClick={onOpenMenu}
                            whileHover={{ scale: 1.03 }}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                cursor: 'pointer',
                                padding: '8px 16px',
                                borderRadius: '999px',
                                backgroundColor: 'rgba(171, 238, 119, 0.22)',
                                border: '1.5px solid rgba(43, 80, 23, 0.32)',
                                color: headerTextColor,
                            }}
                        >
                            <div style={{ width: 'clamp(45px, 6vw, 55px)', overflow: 'hidden' }}>
                                <span
                                    style={{
                                        fontSize: '16px',
                                        fontWeight: 800,
                                        letterSpacing: '-0.01em',
                                        fontFamily: 'var(--font-primary)',
                                        display: 'block',
                                    }}
                                >
                                    {isOpen ? 'Close' : 'Menu'}
                                </span>
                            </div>
                            <motion.div
                                animate={{ rotate: isOpen ? 45 : 0 }}
                                transition={{ duration: 0.6, ease: HEADER_EASE }}
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(2, 5px)',
                                    gap: '5px',
                                    marginTop: '1px',
                                }}
                            >
                                {[...Array(4)].map((_, i) => (
                                    <div
                                        key={i}
                                        style={{
                                            width: '5px',
                                            height: '5px',
                                            borderRadius: '50%',
                                            backgroundColor: 'currentColor',
                                        }}
                                    />
                                ))}
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </motion.header>
    );
};

export default Header;
