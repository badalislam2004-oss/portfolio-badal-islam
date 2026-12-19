import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CAMPAIGN_DECISIONS = [
    {
        channel: 'META ADS',
        metric: '4.8x ROAS',
        decision: 'SCALE BUDGET +42%',
        status: 'SCALING',
    },
    {
        channel: 'GOOGLE ADS',
        metric: '-31% CPA',
        decision: 'HIGH-INTENT BIDDING',
        status: 'OPTIMIZED',
    },
    {
        channel: 'GA4 + CAPI',
        metric: '99.4% MATCH',
        decision: 'SERVER-SIDE ACTIVE',
        status: 'VERIFIED',
    },
];

const HeroMotionDashboard: React.FC = () => {
    const [activeIdx, setActiveIdx] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveIdx((prev) => (prev + 1) % CAMPAIGN_DECISIONS.length);
        }, 2800);
        return () => clearInterval(timer);
    }, []);

    return (
        <div
            style={{
                position: 'relative',
                width: '100%',
                maxWidth: '580px',
                margin: '0 auto',
                padding: 'clamp(12px, 2vw, 24px) 0',
            }}
        >
            {/* Ambient Sulu Glow Behind Laptop */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: '-10%',
                    background:
                        'radial-gradient(circle at 55% 48%, rgba(171, 238, 119, 0.20) 0%, rgba(73, 157, 19, 0.08) 42%, transparent 72%)',
                    filter: 'blur(24px)',
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
            />

            {/* Floating Top-Left KPI Pill */}
            <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                    position: 'absolute',
                    top: '4px',
                    left: '-10px',
                    zIndex: 4,
                    padding: '8px 14px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(12, 20, 9, 0.88)',
                    border: '1px solid rgba(171, 238, 119, 0.38)',
                    backdropFilter: 'blur(12px)',
                    boxShadow: '0 14px 32px rgba(0, 0, 0, 0.45)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                }}
            >
                <span
                    style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        backgroundColor: '#abee77',
                        boxShadow: '0 0 10px #abee77',
                    }}
                />
                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.1em', color: '#f2fde8' }}>
                    +340% ROAS GROWTH
                </span>
            </motion.div>

            {/* Floating Bottom-Right Decision Pill */}
            <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                style={{
                    position: 'absolute',
                    bottom: '6px',
                    right: '-6px',
                    zIndex: 4,
                    padding: '8px 14px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(12, 20, 9, 0.9)',
                    border: '1px solid rgba(171, 238, 119, 0.35)',
                    backdropFilter: 'blur(12px)',
                    boxShadow: '0 14px 32px rgba(0, 0, 0, 0.45)',
                }}
            >
                <div style={{ fontSize: '8px', fontWeight: 800, letterSpacing: '0.14em', color: '#abee77' }}>
                    DECISION ENGINE
                </div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#f2fde8', marginTop: '2px' }}>
                    {CAMPAIGN_DECISIONS[activeIdx].decision}
                </div>
            </motion.div>

            {/* Laptop Frame */}
            <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{ position: 'relative', zIndex: 2 }}
            >
                {/* Laptop Screen Bezel */}
                <div
                    style={{
                        borderRadius: '16px 16px 6px 6px',
                        padding: '10px',
                        background: 'linear-gradient(145deg, #1b2416 0%, #0b0f09 100%)',
                        border: '1px solid rgba(171, 238, 119, 0.28)',
                        boxShadow: '0 28px 60px rgba(0, 0, 0, 0.65)',
                    }}
                >
                    {/* Camera Notch */}
                    <div
                        style={{
                            width: '44px',
                            height: '5px',
                            borderRadius: '999px',
                            backgroundColor: '#050704',
                            margin: '0 auto 8px',
                        }}
                    />

                    {/* Inner Analytics Screen */}
                    <div
                        style={{
                            borderRadius: '8px',
                            backgroundColor: '#070b06',
                            border: '1px solid rgba(242, 253, 232, 0.08)',
                            padding: 'clamp(12px, 1.8vw, 18px)',
                            overflow: 'hidden',
                            position: 'relative',
                        }}
                    >
                        {/* Top OS Bar */}
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                marginBottom: '14px',
                                paddingBottom: '10px',
                                borderBottom: '1px solid rgba(242, 253, 232, 0.08)',
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#ff5f56' }} />
                                <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#ffbd2e' }} />
                                <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#abee77' }} />
                                <span
                                    style={{
                                        marginLeft: '8px',
                                        fontSize: '9px',
                                        fontWeight: 700,
                                        letterSpacing: '0.14em',
                                        color: 'rgba(242, 253, 232, 0.55)',
                                    }}
                                >
                                    GROWTH_DECISION_OS
                                </span>
                            </div>

                            <motion.div
                                animate={{ opacity: [0.55, 1, 0.55] }}
                                transition={{ duration: 1.8, repeat: Infinity }}
                                style={{
                                    fontSize: '8px',
                                    fontWeight: 800,
                                    letterSpacing: '0.12em',
                                    color: '#abee77',
                                    padding: '3px 8px',
                                    borderRadius: '999px',
                                    backgroundColor: 'rgba(171, 238, 119, 0.12)',
                                }}
                            >
                                LIVE_ANALYTICS
                            </motion.div>
                        </div>

                        {/* Animated Revenue / ROAS Motion-Graphics Chart */}
                        <div
                            style={{
                                backgroundColor: 'rgba(171, 238, 119, 0.04)',
                                border: '1px solid rgba(171, 238, 119, 0.14)',
                                borderRadius: '8px',
                                padding: '12px',
                                marginBottom: '12px',
                            }}
                        >
                            <div
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'baseline',
                                    marginBottom: '8px',
                                }}
                            >
                                <span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.12em', color: 'rgba(242, 253, 232, 0.6)' }}>
                                    REVENUE &amp; CONVERSION VELOCITY
                                </span>
                                <span style={{ fontSize: '13px', fontWeight: 800, color: '#abee77' }}>
                                    +184.6%
                                </span>
                            </div>

                            <svg
                                viewBox="0 0 360 110"
                                width="100%"
                                height="96"
                                style={{ display: 'block', overflow: 'visible' }}
                                aria-hidden="true"
                            >
                                <defs>
                                    <linearGradient id="heroChartFill" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#abee77" stopOpacity="0.32" />
                                        <stop offset="100%" stopColor="#abee77" stopOpacity="0" />
                                    </linearGradient>
                                </defs>

                                {/* Subtle grid lines */}
                                {[25, 55, 85].map((y) => (
                                    <line
                                        key={y}
                                        x1="0"
                                        y1={y}
                                        x2="360"
                                        y2={y}
                                        stroke="rgba(242, 253, 232, 0.07)"
                                        strokeDasharray="3 4"
                                    />
                                ))}

                                {/* Area fill */}
                                <motion.path
                                    d="M0,92 C45,88 70,72 115,66 C160,60 190,40 235,34 C280,28 315,16 360,8 L360,110 L0,110 Z"
                                    fill="url(#heroChartFill)"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 1.2, delay: 0.3 }}
                                />

                                {/* Animated trend line */}
                                <motion.path
                                    d="M0,92 C45,88 70,72 115,66 C160,60 190,40 235,34 C280,28 315,16 360,8"
                                    fill="none"
                                    stroke="#abee77"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                                />

                                {/* Pulsing decision node */}
                                <motion.circle
                                    cx="235"
                                    cy="34"
                                    r="4.5"
                                    fill="#abee77"
                                    animate={{ scale: [1, 1.5, 1], opacity: [0.85, 1, 0.85] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                                <motion.circle
                                    cx="360"
                                    cy="8"
                                    r="5"
                                    fill="#f2fde8"
                                    stroke="#abee77"
                                    strokeWidth="2"
                                    animate={{ scale: [1, 1.35, 1] }}
                                    transition={{ duration: 1.8, repeat: Infinity, delay: 0.4 }}
                                />
                            </svg>
                        </div>

                        {/* 3-Channel Decision Cards */}
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(3, 1fr)',
                                gap: '8px',
                            }}
                        >
                            {CAMPAIGN_DECISIONS.map((item, idx) => {
                                const isActive = idx === activeIdx;
                                return (
                                    <motion.div
                                        key={item.channel}
                                        animate={{
                                            borderColor: isActive ? 'rgba(171, 238, 119, 0.65)' : 'rgba(242, 253, 232, 0.08)',
                                            backgroundColor: isActive ? 'rgba(171, 238, 119, 0.1)' : 'rgba(242, 253, 232, 0.02)',
                                        }}
                                        transition={{ duration: 0.35 }}
                                        style={{
                                            borderRadius: '6px',
                                            border: '1px solid',
                                            padding: '9px 8px',
                                        }}
                                    >
                                        <div style={{ fontSize: '8px', fontWeight: 800, letterSpacing: '0.1em', color: 'rgba(242, 253, 232, 0.55)' }}>
                                            {item.channel}
                                        </div>
                                        <div style={{ fontSize: '12px', fontWeight: 800, color: '#f2fde8', margin: '3px 0 2px' }}>
                                            {item.metric}
                                        </div>
                                        <div style={{ fontSize: '7.5px', fontWeight: 800, letterSpacing: '0.08em', color: '#abee77' }}>
                                            {item.status}
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Laptop Base / Hinge */}
                <div
                    style={{
                        height: '12px',
                        width: '106%',
                        marginLeft: '-3%',
                        borderRadius: '0 0 14px 14px',
                        background: 'linear-gradient(180deg, #273220 0%, #10160d 100%)',
                        borderTop: '1px solid rgba(171, 238, 119, 0.25)',
                        display: 'flex',
                        justifyContent: 'center',
                    }}
                >
                    <div
                        style={{
                            width: '72px',
                            height: '4px',
                            borderRadius: '0 0 6px 6px',
                            backgroundColor: '#070a05',
                        }}
                    />
                </div>
            </motion.div>
        </div>
    );
};

export default HeroMotionDashboard;
