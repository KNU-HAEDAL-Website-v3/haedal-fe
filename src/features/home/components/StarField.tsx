import type {CSSProperties} from 'react';

// Fixed star sky behind every page (rendered by the app shell): two generated, tileable star layers.
// The parallax itself is pure CSS (scroll-driven animation), see .star-field in sections.css.

type Layer = {
    tile: number;      // tile size in px (the layer repeats this square)
    count: number;     // stars per tile
    radius: [number, number];
    alpha: [number, number];
    glow: number;      // chance (0–1) of a soft halo around a star
};

const FAR: Layer = {tile: 900, count: 260, radius: [.4, .9], alpha: [.25, .7], glow: 0};
const NEAR: Layer = {tile: 1400, count: 70, radius: [.9, 1.6], alpha: [.6, 1], glow: .35};
const COLORS = ['#ffffff', '#ffffff', '#dfe7ff', '#b9c9ff', '#ffe9c4'];

// Seeded random keeps the sky identical on every visit.
function seeded(seed: number) {
    return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

function starTile({tile, count, radius, alpha, glow}: Layer, seed: number) {
    const rand = seeded(seed);
    const between = ([min, max]: [number, number]) => min + rand() * (max - min);
    // Stars keep a small margin from the edges so no halo is cut where tiles meet.
    const pad = 8;
    let stars = '';
    for (let i = 0; i < count; i++) {
        const x = (pad + rand() * (tile - pad * 2)).toFixed(1);
        const y = (pad + rand() * (tile - pad * 2)).toFixed(1);
        const r = between(radius);
        const a = between(alpha).toFixed(2);
        const color = COLORS[Math.floor(rand() * COLORS.length)];
        if (rand() < glow) stars += `<circle cx="${x}" cy="${y}" r="${(r * 4).toFixed(1)}" fill="url(#h)" opacity="${a}"/>`;
        stars += `<circle cx="${x}" cy="${y}" r="${r.toFixed(2)}" fill="${color}" opacity="${a}"/>`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${tile}" height="${tile}">`
        + '<defs><radialGradient id="h"><stop offset="0" stop-color="#cfdcff" stop-opacity=".55"/><stop offset="1" stop-color="#cfdcff" stop-opacity="0"/></radialGradient></defs>'
        + `${stars}</svg>`;
    return {
        '--tile': `${tile}px`,
        backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
    } as CSSProperties;
}

// Built once at module load: the same strings every render.
const FAR_STYLE = starTile(FAR, 1337);
const NEAR_STYLE = starTile(NEAR, 4242);

export function StarField() {
    return (
        <div className="star-field" aria-hidden="true">
            <div className="star-layer is-far" style={FAR_STYLE} />
            <div className="star-layer is-near" style={NEAR_STYLE} />
        </div>
    );
}
