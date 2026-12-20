import React, { useEffect, useRef, useState } from 'react';

const KPI_DATA = [
    { label: 'Users', val: 242, delta: '▼ -4.5%', cls: 'd' },
    { label: 'New users', val: 55, delta: '▲ +1.8%', cls: 'u' },
    { label: 'Page views', val: 908, delta: '▼ -2.9%', cls: 'd' },
    { label: 'Avg. time', val: '5:36', delta: '▲ +9.5%', cls: 'u' },
    { label: 'Bounce rate', val: '34%', delta: '▼ -6.2%', cls: 'u' },
    { label: 'Conversion', val: '12%', delta: '▲ +2.1%', cls: 'u' },
];

const WORLD_MAP = [
    '     ####        ##   ########        ',
    '   ########     #### ############       ',
    '  ##########     ### ##############   #  ',
    '  ###########    ## ################## ## ',
    '   #########      ##  ###############  #  ',
    '    #######           ############       ',
    '     #####   ######    ##########  ###   ',
    '      ###   ########    #######    ####  ',
    '       ##   ########     #####           ',
    '        #    ######       ###      ####  ',
    '        ##    ####                #####  ',
    '        ###   ###                  ###   ',
];

const Donut: React.FC<{
    segments: Array<[number, string]>;
    label?: string;
    size?: string;
}> = ({ segments, label = '', size = '7em' }) => {
    let offset = 0;
    return (
        <div className="holo-dn" style={{ width: size, flex: 'none' }}>
            <svg viewBox="0 0 100 100">
                <circle r="40" cx="50" cy="50" fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="11" />
                {segments.map(([len, color], i) => {
                    const dashOffset = -offset - 1.5;
                    offset += len;
                    return (
                        <circle
                            key={i}
                            r="40"
                            cx="50"
                            cy="50"
                            pathLength={100}
                            fill="none"
                            stroke={color}
                            strokeWidth="11"
                            strokeLinecap="round"
                            strokeDasharray={`${len - 3} 100`}
                            strokeDashoffset={dashOffset}
                            transform="rotate(-90 50 50)"
                        />
                    );
                })}
                {label && (
                    <text x="50" y="57" textAnchor="middle" fontSize="21" fontWeight="300" fill="currentColor">
                        {label}
                    </text>
                )}
            </svg>
        </div>
    );
};

const HeroHoloScene: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const sceneRef = useRef<HTMLDivElement | null>(null);
    const [users, setUsers] = useState(242);
    const [pageViews, setPageViews] = useState(908);

    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) return;

        const id = window.setInterval(() => {
            setUsers((u) => u + 1 + Math.floor(Math.random() * 3));
            setPageViews((p) => p + 2 + Math.floor(Math.random() * 5));
        }, 2400);
        return () => window.clearInterval(id);
    }, []);

    useEffect(() => {
        const cv = canvasRef.current;
        if (!cv) return;
        const x = cv.getContext('2d');
        if (!x) return;

        const TL = 0.38;
        const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let W = 0;
        let H = 0;
        let R = 0;
        let cx = 0;
        let cy = 0;
        let mx = 0;
        let T = 0;
        let raf = 0;

        const rnd = () => {
            const u = Math.random() * 2 - 1;
            const t = Math.random() * 6.2832;
            const s = Math.sqrt(1 - u * u);
            return [s * Math.cos(t), u, s * Math.sin(t)];
        };

        const P: Array<[number, number, number, number]> = [];
        const N: Array<[number, number, number, number]> = [];
        for (let i = 0; i < 420; i++) {
            const v = rnd();
            const r = 0.9 + Math.random() * 0.24;
            P.push([v[0] * r, v[1] * r, v[2] * r, 1.2 + Math.random() * 2]);
        }
        for (let i = 0; i < 12; i++) {
            const v = rnd();
            const r = 1 + Math.random() * 0.12;
            N.push([v[0] * r, v[1] * r, v[2] * r, 4 + Math.random() * 4]);
        }

        const pr = (p: number[], ry: number): [number, number, number] => {
            const c = Math.cos(ry);
            const s = Math.sin(ry);
            const X = p[0] * c + p[2] * s;
            const Z = -p[0] * s + p[2] * c;
            const ct = Math.cos(TL);
            const st = Math.sin(TL);
            return [cx + X * R, cy + (p[1] * ct - Z * st) * R, p[1] * st + Z * ct];
        };

        const ob = (t: number, i: number, r: number) => [
            Math.cos(t) * r,
            Math.sin(t) * Math.cos(i) * r,
            Math.sin(t) * Math.sin(i) * r,
        ];

        const ring = (i: number, r: number, lw: number, a: number) => {
            x.globalAlpha = a;
            x.strokeStyle = '#9cf06a';
            x.lineWidth = lw;
            x.beginPath();
            for (let k = 0; k <= 120; k++) {
                const q = pr(ob((k / 120) * 6.2832, i, r), 0);
                if (k) x.lineTo(q[0], q[1]);
                else x.moveTo(q[0], q[1]);
            }
            x.stroke();
        };

        const draw = (t: number) => {
            const ry = t * 0.1 + mx * 0.4;
            x.clearRect(0, 0, W, H);
            x.strokeStyle = '#9cf06a';
            x.lineWidth = 1;

            const seg = (f: (a: number) => number[], n: number) => {
                let pp: [number, number, number] | null = null;
                for (let k = 0; k <= n; k++) {
                    const q = pr(f((k / n) * 6.2832), ry);
                    if (pp) {
                        x.globalAlpha = 0.07 + (0.25 * (q[2] + pp[2] + 2)) / 4;
                        x.beginPath();
                        x.moveTo(pp[0], pp[1]);
                        x.lineTo(q[0], q[1]);
                        x.stroke();
                    }
                    pp = q;
                }
            };

            for (let la = -75; la <= 75; la += 15) {
                const y = Math.sin(la * 0.01745);
                const r = Math.cos(la * 0.01745);
                seg((a) => [r * Math.cos(a), y, r * Math.sin(a)], 64);
            }
            for (let lo = 0; lo < 6; lo++) {
                const a0 = (lo * Math.PI) / 6;
                seg((f) => [Math.cos(f) * Math.cos(a0), Math.sin(f), Math.cos(f) * Math.sin(a0)], 64);
            }

            ring(1.0, 1.32, R * 0.012, 0.25);
            ring(-0.55, 1.12, 1.2, 0.35);
            ring(0.2, 1.5, 1, 0.2);

            x.fillStyle = '#c5f7a3';
            for (const p of P) {
                const q = pr(p, ry);
                x.globalAlpha = 0.12 + (0.5 * (q[2] + 1.2)) / 2.4;
                x.fillRect(q[0], q[1], p[3], p[3]);
            }

            x.fillStyle = '#9cf06a';
            for (const p of N) {
                const q = pr(p, ry);
                x.globalAlpha = 0.3 + (0.5 * (q[2] + 1)) / 2;
                x.beginPath();
                x.arc(q[0], q[1], p[3], 0, 6.2832);
                x.fill();
            }

            const th = t * 0.4 + 1;
            const q = pr(ob(th, 1.0, 1.32), 0);
            const q2 = pr(ob(th + 0.03, 1.0, 1.32), 0);
            const ang = Math.atan2(q2[1] - q[1], q2[0] - q[0]);
            const s = R * 0.07 * (1 + q[2] * 0.18);

            x.globalAlpha = 1;
            x.save();
            x.translate(q[0], q[1]);
            x.rotate(ang + 0.6);
            x.fillStyle = '#9cf06a';
            x.fillRect(-s * 0.16, -s * 1.9, s * 0.32, s * 3.8);
            x.fillStyle = '#7fb35a';
            x.beginPath();
            for (let k = 0; k < 6; k++) {
                const a = k * 1.0472;
                const px = Math.cos(a) * s * 0.62;
                const py = Math.sin(a) * s * 0.62;
                if (k) x.lineTo(px, py);
                else x.moveTo(px, py);
            }
            x.fill();
            x.fillStyle = '#a35cff';
            x.fillRect(-s * 0.05, -s * 1.9, s * 0.1, s * 0.14);
            x.restore();
            x.globalAlpha = 1;
        };

        const rs = () => {
            const D = Math.min(window.devicePixelRatio || 1, 2);
            W = cv.clientWidth;
            H = cv.clientHeight;
            cv.width = W * D;
            cv.height = H * D;
            x.setTransform(D, 0, 0, D, 0, 0);
            R = Math.min(W, H) * 0.42;
            cx = W * 0.52;
            cy = H * 0.48;
            draw(T);
        };

        const onMove = (e: PointerEvent) => {
            mx = e.clientX / window.innerWidth - 0.5;
            if (sceneRef.current) {
                sceneRef.current.style.setProperty('--ry', mx.toFixed(3));
                sceneRef.current.style.setProperty('--rx', (e.clientY / window.innerHeight - 0.5).toFixed(3));
            }
        };

        const loop = (ms: number) => {
            T = ms / 1000;
            draw(T);
            raf = requestAnimationFrame(loop);
        };

        rs();
        window.addEventListener('resize', rs);
        if (!RM) {
            window.addEventListener('pointermove', onMove);
            raf = requestAnimationFrame(loop);
        }

        return () => {
            window.removeEventListener('resize', rs);
            window.removeEventListener('pointermove', onMove);
            cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <div className="holo-wrap">
            <style>{`
                .holo-wrap {
                    container-type: inline-size;
                    width: min(100%, 680px);
                    aspect-ratio: 1 / 1.02;
                    margin: auto;
                    position: relative;
                    perspective: 1500px;
                }
                .holo-canvas {
                    position: absolute;
                    inset: -8%;
                    width: 116%;
                    height: 116%;
                    pointer-events: none;
                    z-index: 0;
                }
                .holo-scene {
                    position: relative;
                    width: 100%;
                    height: 100%;
                    z-index: 2;
                    font-size: 1.7cqw;
                    transform-style: preserve-3d;
                    transform: rotateY(calc(-12deg + var(--ry, 0) * 12deg)) rotateX(calc(5deg + var(--rx, 0) * -9deg));
                    transition: transform 0.2s ease-out;
                }
                .holo-pn {
                    position: absolute;
                    border-radius: 1.4em;
                    overflow: hidden;
                    background: color-mix(in srgb, var(--card-bg) 82%, transparent);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    border: 1px solid var(--border-color);
                    box-shadow: 0 2.5em 4em rgba(0, 0, 0, 0.14);
                    transform: translateZ(var(--z, 0px));
                    animation: holo-fl var(--d, 6s) ease-in-out infinite;
                    color: var(--text-color);
                    display: flex;
                    flex-direction: column;
                }
                @keyframes holo-fl { 50% { translate: 0 -10px; } }
                .holo-pb {
                    height: 1.9em;
                    background: #fff;
                    display: flex;
                    align-items: center;
                    gap: 0.45em;
                    padding: 0 0.9em;
                    flex: none;
                }
                .holo-pb i { width: 0.75em; height: 0.75em; border-radius: 50%; background: #8a8f98; }
                .holo-pb i:nth-child(n+2) { background: #2f80ed; }
                .holo-bd { flex: 1; padding: 0.9em; display: flex; gap: 0.8em; align-items: center; min-height: 0; }
                .holo-dn svg { width: 100%; display: block; }
                .holo-lb2 { font: 700 0.85em/1.9 ui-monospace, Menlo, monospace; color: #a3b595; }
                .holo-tt { font: 700 0.85em ui-monospace, Menlo, monospace; letter-spacing: 0.08em; color: #a3b595; display: block; }
                .holo-srch { flex-direction: row; align-items: center; justify-content: space-between; padding: 0 1.6em; border-radius: 99px; font-size: 1.15em; }
                .holo-ty {
                    font: 600 1em ui-monospace, Menlo, monospace;
                    overflow: hidden;
                    white-space: nowrap;
                    width: 0;
                    border-right: 2px solid #9cf06a;
                    animation: holo-tp 6s steps(18) infinite;
                }
                @keyframes holo-tp { 0% { width: 0; } 55%, 90% { width: 18ch; } 100% { width: 0; } }
                .holo-pt { font: 700 0.7em ui-monospace, Menlo, monospace; color: #444; margin-left: 0.6em; letter-spacing: 0.06em; }
                .holo-lvd { margin-left: auto; color: #22a85a; font: 800 0.65em ui-monospace, monospace; }
                .holo-db { flex: 1; display: grid; grid-template-rows: auto 1fr 1fr; gap: 0.45em; padding: 0.6em; min-height: 0; }
                .holo-kp { display: grid; grid-template-columns: repeat(6, 1fr); gap: 0.35em; }
                .holo-k { background: rgba(var(--text-color-rgb), 0.06); border-radius: 0.55em; padding: 0.4em 0.45em; font-size: 0.62em; color: var(--text-color); display: grid; }
                .holo-k strong { font: 700 2em/1.15 Outfit, sans-serif; color: #3b8cf5; }
                .holo-k svg { width: 100%; height: 1.2em; }
                .holo-k em { font-style: normal; font-size: 0.9em; }
                .holo-k .u { color: #9cf06a; }
                .holo-k .d { color: #ef6b5b; }
                .holo-r2 { display: grid; grid-template-columns: 1.2fr 1fr 0.85fr; gap: 0.35em; min-height: 0; }
                .holo-cl { background: rgba(var(--text-color-rgb), 0.05); border-radius: 0.55em; padding: 0.4em 0.5em; display: flex; flex-direction: column; min-height: 0; font-size: 0.64em; color: var(--text-color); }
                .holo-cl b { font-weight: 600; margin-bottom: 0.3em; }
                .holo-cl u { text-decoration: none; float: right; color: var(--text-color); }
                .holo-cl > svg { flex: 1; min-height: 0; width: 100%; }
                .holo-dv { flex: 1; display: flex; gap: 0.3em; align-items: flex-end; min-height: 0; }
                .holo-dv svg { flex: 1; height: 70%; }
                .holo-hb span { display: block; height: 0.55em; margin: 0.32em 0; border-radius: 3px; width: calc(var(--w) * 1%); background: var(--c); transform-origin: left; animation: holo-gr 3s ease-in-out infinite alternate; }
                @keyframes holo-gr { from { scale: 0.55 1; } to { scale: 1 1; } }
                .holo-bars { display: flex; align-items: flex-end; gap: 0.3em; min-height: 0; }
                .holo-bars span { flex: 1; height: calc(var(--h) * 1%); border-radius: 2px; background: linear-gradient(#4285f4, #25f4ee); transform-origin: bottom; animation: holo-bar 2.4s ease-in-out infinite alternate; animation-delay: calc(var(--i) * 0.08s); }
                @keyframes holo-bar { from { scale: 1 0.45; } to { scale: 1 1; } }
                @keyframes holo-br { from { scale: 1 0.8; } to { scale: 1 1; } }
                .holo-pg { fill: none; stroke: #9cf06a; stroke-width: 0.25; transform-box: fill-box; transform-origin: center; animation: holo-pgp 2.2s ease-out infinite; }
                @keyframes holo-pgp { from { scale: 0.3; opacity: 1; } to { scale: 2.6; opacity: 0; } }
                .holo-lnp { fill: none; stroke: #3b8cf5; stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 1; animation: holo-dr 4.5s linear infinite; }
                @keyframes holo-dr { 0% { stroke-dashoffset: 1; } 75%, 100% { stroke-dashoffset: 0; } }
                .holo-gl { background: linear-gradient(160deg, #fff, #e8edfc); color: #27304f; border: 1px solid #fff; border-radius: 1.3em; box-shadow: 0 1.6em 3em rgba(40, 60, 140, 0.4), inset 0 -0.3em 0.6em rgba(70, 90, 200, 0.12); backdrop-filter: none; -webkit-backdrop-filter: none; }
                .holo-gl .holo-pb { background: transparent; border-bottom: 1px solid #e3e8f7; }
                .holo-gl .holo-pt { color: #27304f; font-size: 0.72em; }
                .holo-gb { transform-box: fill-box; transform-origin: bottom; animation: holo-bar 2.4s ease-in-out infinite alternate; animation-delay: calc(var(--k) * 0.25s); }
                .holo-ah { animation: holo-ah 4.5s linear infinite; }
                @keyframes holo-ah { 0%, 72% { opacity: 0; } 82%, 100% { opacity: 1; } }
                .holo-ck { width: 1.7em; height: 1.7em; border-radius: 50%; background: #22c55e; color: #fff; display: grid; place-items: center; font-weight: 800; font-size: 0.9em; flex: none; box-shadow: 0 0.3em 0.6em rgba(34, 197, 94, 0.45); }
                .holo-cks { display: grid; gap: 0.4em; }
                .holo-sls { flex: 1; }
                .holo-sls i, .holo-sl { display: block; height: 0.55em; border-radius: 9px; background: #c5cde6; margin: 0.45em 0; }
                .holo-sls i:nth-child(2) { width: 65%; }
                .holo-pt3 { flex: 1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5em; padding: 0.6em; min-height: 0; }
                .holo-pr { position: relative; background: #eef1fc; border-radius: 0.9em; display: grid; justify-items: center; align-content: center; padding: 0.3em; }
                .holo-pr > span { font-size: 2.3em; line-height: 1; }
                .holo-pr .holo-sl { width: 70%; }
                .holo-bg { position: absolute; right: 0.2em; bottom: 0.2em; width: 1.7em; height: 1.7em; border-radius: 50%; color: #fff; display: grid; place-items: center; font-size: 0.85em; }
                .holo-bg.r { background: #ef4444; animation: holo-pu2 1.6s ease-in-out infinite; }
                .holo-bg.g { background: #22c55e; }
                .holo-bg.x { background: #6b7280; }
                @keyframes holo-pu2 { 50% { scale: 1.2; } }
                .holo-chips { display: flex; gap: 0.4em; font: 700 0.68em ui-monospace, Menlo, monospace; flex: none; }
                .holo-chips span { padding: 0.25em 0.55em; border-radius: 0.4em; background: rgba(var(--text-color-rgb), 0.08); }
                .holo-chips b { color: #f28c28; margin-right: 0.35em; }
                .holo-cal { width: 4.2em; flex: none; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.18em; padding: 0.5em; background: #eef1fc; border-radius: 0.6em; border-top: 0.55em solid #5b8cff; }
                .holo-cal i { aspect-ratio: 1; background: #aebcf0; border-radius: 2px; }
                .holo-cal i.o { background: #2f6fed; }
                .holo-adt { aspect-ratio: 1; display: grid; place-items: center; align-content: center; gap: 0.2em; border-radius: 2em !important; }
                .holo-adt svg { width: 58%; }
                .holo-adt b { font: 800 1.05em Outfit, sans-serif; }
                .holo-ok { position: absolute; padding: 0.6em 1.2em; border-radius: 99px; background: #ff7a1a; color: #fff; font: 800 0.85em ui-monospace, monospace; letter-spacing: 0.1em; transform: translateZ(var(--z)); box-shadow: 0 1em 2em rgba(255, 122, 26, 0.4); animation: holo-fl 4.5s ease-in-out infinite; }
                .holo-paper { position: absolute; background: #f3f6fb; border-radius: 0.5em; padding: 0.7em; display: flex; gap: 0.8em; align-items: center; transform: translateZ(-70px) rotateX(58deg) rotateZ(var(--rz)); transform-origin: top center; box-shadow: 0 1em 2em rgba(0, 0, 0, 0.35); }
                .holo-pie { width: 4.2em; aspect-ratio: 1; flex: none; border-radius: 50%; background: conic-gradient(#f28c28 0 36%, #2f80ed 36% 68%, #fbbf24 68% 100%); animation: holo-sp 20s linear infinite; }
                @keyframes holo-sp { to { rotate: 360deg; } }
                .holo-ln { flex: 1; }
                .holo-ln i { display: block; height: 0.5em; margin: 0.5em 0; border-radius: 9px; background: linear-gradient(90deg, #2f80ed var(--w), #cfd8e6 0); }
                .holo-ln i:nth-child(2) { background: linear-gradient(90deg, #f28c28 var(--w), #cfd8e6 0); }
            `}</style>

            <canvas ref={canvasRef} className="holo-canvas" aria-hidden="true" />

            <div ref={sceneRef} className="holo-scene">
                {/* Search Bar */}
                <div className="holo-pn holo-srch" style={{ left: '27%', top: '0%', width: '46%', height: '8.5%', '--z': '80px', '--d': '7s' } as React.CSSProperties}>
                    <span className="holo-ty">google ads roas...</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="10" cy="10" r="6" />
                        <path d="m15 15 6 6" />
                    </svg>
                </div>

                {/* CTR Donut */}
                <div className="holo-pn" style={{ left: '0%', top: '12%', width: '21%', height: '27%', '--z': '40px', '--d': '6s' } as React.CSSProperties}>
                    <div className="holo-pb"><i /><i /><i /></div>
                    <div className="holo-bd">
                        <Donut size="5em" label="75%" segments={[[20, '#ea4335'], [20, '#fbbc04'], [20, '#4285f4'], [35, '#34a853']]} />
                        <div className="holo-lb2">CTR<br />20%<br />20%<br />20%<br />35%</div>
                    </div>
                </div>

                {/* Impressions */}
                <div className="holo-pn" style={{ left: '0%', top: '43%', width: '19%', height: '20%', '--z': '20px', '--d': '7.5s' } as React.CSSProperties}>
                    <div className="holo-bd" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '0.3em' }}>
                        <b className="holo-tt">IMPRESSIONS</b>
                        <svg viewBox="0 0 100 40" preserveAspectRatio="none" style={{ flex: 1, minHeight: 0, animation: 'holo-br 4s ease-in-out infinite alternate', transformOrigin: 'bottom' }}>
                            <path d="M0 40V28C8 10 14 10 20 26C26 6 34 6 40 24C48 4 58 6 64 26C72 14 84 12 100 30V40Z" fill="#14a39a" />
                        </svg>
                    </div>
                </div>

                {/* GA4 Analytics Monitor */}
                <div className="holo-pn" style={{ left: '21%', top: '14%', width: '54%', height: '56%', '--z': '0px', '--d': '8s' } as React.CSSProperties}>
                    <div className="holo-pb">
                        <i /><i /><i />
                        <span className="holo-pt">GA4 &middot; ANALYTICS</span>
                        <span className="holo-lvd">&#9679; LIVE</span>
                    </div>
                    <div className="holo-db">
                        <div className="holo-kp">
                            {KPI_DATA.map((k, i) => {
                                const displayVal = i === 0 ? users : i === 2 ? pageViews : k.val;
                                const pts = [...Array(10)]
                                    .map((_, j) => `${(j * 3.3).toFixed(1)},${(4 + Math.sin(j * 1.9 + i * 2) * 2.6).toFixed(1)}`)
                                    .join(' ');
                                return (
                                    <div key={k.label} className="holo-k">
                                        <small>{k.label}</small>
                                        <strong>{displayVal}</strong>
                                        <svg viewBox="0 0 30 8" preserveAspectRatio="none">
                                            <polyline fill="none" stroke="#3b8cf5" strokeWidth="1" vectorEffect="non-scaling-stroke" points={pts} />
                                        </svg>
                                        <em className={k.cls}>{k.delta}</em>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="holo-r2">
                            <div className="holo-cl">
                                <b>Visitors countries</b>
                                <svg viewBox="0 0 40 14">
                                    {WORLD_MAP.map((row, y) =>
                                        [...row].map((ch, x) =>
                                            ch === '#' ? (
                                                <circle
                                                    key={`${x}-${y}`}
                                                    cx={x + 0.5}
                                                    cy={y + 0.5}
                                                    r="0.38"
                                                    fill="#3b8cf5"
                                                    opacity={0.5 + ((x * 7 + y * 3) % 5) / 10}
                                                />
                                            ) : null
                                        )
                                    )}
                                    <circle className="holo-pg" cx="8" cy="4" r="1" />
                                    <circle className="holo-pg" cx="27" cy="3.5" r="1" style={{ animationDelay: '-0.8s' }} />
                                    <circle className="holo-pg" cx="31" cy="9" r="1" style={{ animationDelay: '-1.5s' }} />
                                </svg>
                            </div>
                            <div className="holo-cl">
                                <b>Traffic origin</b>
                                <div className="holo-hb">
                                    <span style={{ '--w': 92, '--c': 'linear-gradient(90deg,#2f80ed 68%,#a9ccf8 68%)' } as React.CSSProperties} />
                                    <span style={{ '--w': 78, '--c': 'linear-gradient(90deg,#2f80ed 55%,#a9ccf8 55%)' } as React.CSSProperties} />
                                    <span style={{ '--w': 60, '--c': 'linear-gradient(90deg,#2f80ed 70%,#a9ccf8 70%)' } as React.CSSProperties} />
                                    <span style={{ '--w': 44, '--c': 'linear-gradient(90deg,#2f80ed 50%,#a9ccf8 50%)' } as React.CSSProperties} />
                                    <span style={{ '--w': 30, '--c': 'linear-gradient(90deg,#2f80ed 60%,#a9ccf8 60%)' } as React.CSSProperties} />
                                </div>
                            </div>
                            <div className="holo-cl">
                                <b>Target</b>
                                <div style={{ margin: 'auto', width: '82%' }}>
                                    <Donut size="100%" label="72%" segments={[[72, '#2f80ed']]} />
                                </div>
                            </div>
                        </div>

                        <div className="holo-r2">
                            <div className="holo-cl">
                                <b>Sales <u>$23K</u></b>
                                <svg viewBox="0 0 100 40" preserveAspectRatio="none">
                                    <defs>
                                        <linearGradient id="holo-sg" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0" stopColor="#3b8cf5" stopOpacity=".5" />
                                            <stop offset="1" stopColor="#3b8cf5" stopOpacity="0" />
                                        </linearGradient>
                                    </defs>
                                    <path d="M0 32L10 18L20 26L32 10L42 22L54 6L66 14L80 2L100 10V40H0Z" fill="url(#holo-sg)" />
                                    <path className="holo-lnp" pathLength={1} vectorEffect="non-scaling-stroke" d="M0 32L10 18L20 26L32 10L42 22L54 6L66 14L80 2L100 10" />
                                </svg>
                            </div>
                            <div className="holo-cl">
                                <b>Visitors devices</b>
                                <div className="holo-dv">
                                    <Donut size="40%" segments={[[40, '#2f80ed'], [30, '#6aa9f7'], [30, '#bcd7fb']]} />
                                    <svg viewBox="0 0 60 30" preserveAspectRatio="none">
                                        <path d="M0 30V20L12 24L24 12L34 18L46 6L60 14V30Z" fill="#2f80ed" />
                                        <path d="M0 30V26L14 20L26 24L40 14L60 20V30Z" fill="#6aa9f7" opacity=".8" />
                                    </svg>
                                </div>
                            </div>
                            <div className="holo-cl">
                                <b>Uptime <u>99.9%</u></b>
                                <div className="holo-bars" style={{ flex: 1 }}>
                                    {[...Array(12)].map((_, i) => (
                                        <span
                                            key={i}
                                            style={{
                                                '--h': 25 + (Math.round(Math.abs(Math.sin(i * 1.7) * 55 + i * 1.6)) % 70),
                                                '--i': i,
                                            } as React.CSSProperties}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Glossy Growth Card */}
                <div className="holo-pn holo-gl" style={{ left: '76%', top: '5%', width: '24%', height: '18%', '--z': '60px', '--d': '6s' } as React.CSSProperties}>
                    <div className="holo-bd" style={{ padding: '0.7em' }}>
                        <svg viewBox="0 0 100 52" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                            <defs>
                                <linearGradient id="holo-bl" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0" stopColor="#5b8cff" />
                                    <stop offset="1" stopColor="#2f5be0" />
                                </linearGradient>
                            </defs>
                            <g fill="url(#holo-bl)">
                                <rect x="6" y="38" width="16" height="12" rx="3" className="holo-gb" style={{ '--k': 0 } as React.CSSProperties} />
                                <rect x="28" y="30" width="16" height="20" rx="3" className="holo-gb" style={{ '--k': 1 } as React.CSSProperties} />
                                <rect x="50" y="22" width="16" height="28" rx="3" className="holo-gb" style={{ '--k': 2 } as React.CSSProperties} />
                                <rect x="72" y="10" width="16" height="40" rx="3" className="holo-gb" style={{ '--k': 3 } as React.CSSProperties} />
                            </g>
                            <path className="holo-lnp" pathLength={1} style={{ stroke: '#22c55e', strokeWidth: 4.5 }} d="M4 30L34 20L52 14L86 3" />
                            <path className="holo-ah" d="M80 -4L96 2L84 14Z" fill="#22c55e" />
                        </svg>
                    </div>
                </div>

                {/* Glossy Target Card */}
                <div className="holo-pn holo-gl" style={{ left: '78%', top: '25%', width: '22%', height: '12%', '--z': '80px', '--d': '5.2s' } as React.CSSProperties}>
                    <div className="holo-bd" style={{ padding: '0.7em' }}>
                        <svg viewBox="0 0 40 40" style={{ width: '3.6em', flex: 'none' }}>
                            <circle cx="20" cy="20" r="18" fill="#2f6fed" />
                            <circle cx="20" cy="20" r="13" fill="#fff" />
                            <circle cx="20" cy="20" r="8" fill="#2f6fed" />
                            <circle cx="20" cy="20" r="3.5" fill="#fff" />
                            <path d="M20 20L35 5" stroke="#ff8a1f" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                        <div className="holo-sls"><i /><i /></div>
                        <div className="holo-cks"><span className="holo-ck">&#10003;</span><span className="holo-ck">&#10003;</span></div>
                    </div>
                </div>

                {/* Google Merchant Center Card */}
                <div className="holo-pn holo-gl" style={{ left: '76%', top: '40%', width: '24%', height: '20%', '--z': '70px', '--d': '6.4s' } as React.CSSProperties}>
                    <div className="holo-pb"><i /><i /><i /><span className="holo-pt">Merchant Center</span></div>
                    <div className="holo-pt3">
                        <div className="holo-pr"><span>&#128095;</span><i className="holo-sl" /><b className="holo-bg r">!</b></div>
                        <div className="holo-pr"><span>&#127911;</span><i className="holo-sl" /><b className="holo-bg g">&#10003;</b></div>
                        <div className="holo-pr"><span>&#128092;</span><i className="holo-sl" /><b className="holo-bg x">&#10005;</b></div>
                    </div>
                </div>

                {/* Sales Opportunity Card */}
                <div className="holo-pn" style={{ left: '19%', top: '73%', width: '46%', height: '21%', '--z': '30px', '--d': '7s' } as React.CSSProperties}>
                    <div className="holo-pb"><i /><i /><i /><span className="holo-pt">SALES OPPORTUNITY</span></div>
                    <div className="holo-bd" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '0.4em', padding: '0.6em 0.9em' }}>
                        <div className="holo-chips">
                            <span><b>LEADS</b>10K</span>
                            <span><b>CPL</b>$4.2</span>
                            <span><b>ROAS</b>4.8x</span>
                            <span><b>CVR</b>12%</span>
                        </div>
                        <svg viewBox="0 0 100 40" preserveAspectRatio="none" style={{ flex: 1, minHeight: 0, width: '100%' }}>
                            <g style={{ transformOrigin: '50% 100%', animation: 'holo-br 5s ease-in-out infinite alternate' }}>
                                <path d="M0 40V22L8 14L16 24L26 8L36 20L46 10L56 26L68 12L80 22L90 8L100 18V40Z" fill="#2f80ed" opacity=".85" />
                            </g>
                            <g style={{ transformOrigin: '50% 100%', animation: 'holo-br 3.6s ease-in-out infinite alternate-reverse' }}>
                                <path d="M0 40V30L10 22L20 32L30 18L40 28L50 14L60 30L72 20L84 30L94 16L100 26V40Z" fill="#f28c28" />
                            </g>
                        </svg>
                    </div>
                </div>

                {/* Calendar Card */}
                <div className="holo-pn holo-gl" style={{ left: '79%', top: '62%', width: '21%', height: '12%', '--z': '100px', '--d': '5.8s' } as React.CSSProperties}>
                    <div className="holo-bd" style={{ padding: '0.7em' }}>
                        <div className="holo-cal">
                            <i /><i /><i /><i /><i className="o" /><i /><i /><i /><i /><i className="o" /><i /><i />
                        </div>
                        <div className="holo-sls"><i /><i /></div>
                        <span className="holo-ck" style={{ fontSize: '1.2em' }}>&#8599;</span>
                    </div>
                </div>

                {/* Google Ads Badge */}
                <div className="holo-pn holo-gl holo-adt" style={{ left: '-2%', top: '70%', width: '17%', '--z': '120px', '--d': '5s' } as React.CSSProperties}>
                    <svg viewBox="0 0 64 60">
                        <line x1="30" y1="14" x2="14" y2="40" stroke="#fbbc04" strokeWidth="14" strokeLinecap="round" />
                        <line x1="32" y1="14" x2="52" y2="46" stroke="#4285f4" strokeWidth="14" strokeLinecap="round" />
                        <circle cx="14" cy="46" r="8.5" fill="#34a853" />
                    </svg>
                    <b>Google Ads</b>
                </div>

                {/* Tilted Paper Reports */}
                <div className="holo-paper" style={{ left: '2%', top: '90%', width: '36%', height: '14%', '--rz': '-6deg' } as React.CSSProperties}>
                    <div className="holo-pie" />
                    <div className="holo-ln">
                        <i style={{ '--w': '80%' } as React.CSSProperties} />
                        <i style={{ '--w': '55%' } as React.CSSProperties} />
                        <i style={{ '--w': '70%' } as React.CSSProperties} />
                    </div>
                </div>
                <div className="holo-paper" style={{ left: '50%', top: '95%', width: '38%', height: '13%', '--rz': '5deg' } as React.CSSProperties}>
                    <div className="holo-ln">
                        <i style={{ '--w': '60%' } as React.CSSProperties} />
                        <i style={{ '--w': '85%' } as React.CSSProperties} />
                        <i style={{ '--w': '40%' } as React.CSSProperties} />
                    </div>
                    <div className="holo-pie" style={{ animationDirection: 'reverse' }} />
                </div>

                <div className="holo-ok" style={{ left: '60%', top: '69.5%', '--z': '90px' } as React.CSSProperties}>
                    TRACKED &#10003;
                </div>
            </div>
        </div>
    );
};

export default HeroHoloScene;
