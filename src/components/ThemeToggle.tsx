import React, { useRef, useCallback } from 'react';

export interface ThemeToggleOrigin {
    x: number;
    y: number;
}

interface ThemeToggleProps {
    theme: 'light' | 'dark';
    onToggle: (origin?: ThemeToggleOrigin) => void;
    size?: number;
    className?: string;
    style?: React.CSSProperties;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggle, className, style }) => {
    const trackRef = useRef<HTMLSpanElement>(null);

    // In `src/index.css`, `theme === 'light'` is the dark (#132c07) night theme,
    // and `theme === 'dark'` is the light (#f2fde8) paper theme.
    const isNight = theme === 'light';

    const handleClick = useCallback(() => {
        const rect = trackRef.current?.getBoundingClientRect();
        const origin: ThemeToggleOrigin | undefined = rect
            ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
            : undefined;

        if (origin) {
            const prefersReduced =
                typeof window !== 'undefined' &&
                window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
            window.setTimeout(
                () => {
                    window.dispatchEvent(
                        new CustomEvent('portfolio:theme-drop', {
                            detail: origin,
                        })
                    );
                },
                prefersReduced ? 0 : 260
            );
        }

        onToggle(origin);
    }, [onToggle]);

    return (
        <button
            type="button"
            role="switch"
            aria-checked={isNight}
            aria-label={isNight ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={handleClick}
            className={`tgl-pill${isNight ? ' is-night' : ''}${className ? ` ${className}` : ''}`}
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                ...style,
            }}
        >
            <span
                ref={trackRef}
                style={{
                    position: 'relative',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '60px',
                    height: '32px',
                    padding: '0 7px',
                    borderRadius: '999px',
                    backgroundColor: 'rgba(var(--text-color-rgb), 0.06)',
                    border: '1px solid var(--border-color)',
                    transition: 'background-color 0.3s ease, border-color 0.3s ease',
                }}
            >
                {/* Sun icon (left) */}
                <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--text-color)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ opacity: isNight ? 0.35 : 0, transition: 'opacity 0.25s ease' }}
                    aria-hidden="true"
                >
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>

                {/* Moon icon (right) */}
                <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--text-color)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ opacity: isNight ? 0 : 0.4, transition: 'opacity 0.25s ease' }}
                    aria-hidden="true"
                >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>

                {/* Active sliding thumb with crisp Moon / Sun icon */}
                <span
                    style={{
                        position: 'absolute',
                        top: '3px',
                        left: isNight ? '31px' : '3px',
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--accent-color)',
                        color: 'var(--accent-contrast)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'left 0.32s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s ease',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
                    }}
                    aria-hidden="true"
                >
                    {isNight ? (
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </svg>
                    ) : (
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                        </svg>
                    )}
                </span>
            </span>
        </button>
    );
};

export default ThemeToggle;
