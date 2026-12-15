import {DataMoon} from './DataMoon';
import {onTypewriterSettled} from '../../../shared/lib/typewriter';
import {useEffect, useLayoutEffect, useRef, useState, type CSSProperties} from 'react';

// Night-sky hero: a sheet of rounded square cells with a giant "data moon" (the club logo filled with
// small lines of code, see DataMoon) rising from the bottom. HAE / symbol / DAL sit
// on the middle row, edge to edge with the page content; the wordmark is blended with `difference`, so it inverts
// against the code-filled logo.
// The cell sheet (the "stage") is taller than the section: rows are cropped off the top so the
// wordmark row (mid) sits in the vertical centre of the first screen. The sheet runs on below the
// wordmark until the moon is complete; below the first screen the moon fades out. The cells are
// only a layout grid: no tiles are drawn, the star sky shows through.


// crop: cells cut off the top of the stage (fractional).
// screen: the first screen's height below the hero's top edge (px).
// top: the hero's offset from the top of the page (px).
type Grid = {width: number; cols: number; rows: number; mid: number; cell: number; crop: number; screen: number; top: number};

// Logo box size in cells; must match --moon-d / .hero-moon in hero.css.
const MOON_D = 6.1;
const MOON_TOP = 1.25; // moon top edge, in cells above the wordmark row's bottom edge

// top: the hero's offset from the top of the page (the header above it).
function measureGrid(width: number, top: number): Grid {
    // The wordmark takes 7 cells (one per glyph) with one more cell on each side, of which only
    // the inner quarter shows: 7.5 cells span the screen width, the stage is shifted 3/4 cell left.
    const cols = 9;
    const view = cols - 1.5;
    const cell = width / view;
    const minRows = width < 720 ? 9 : 5;
    const screen = window.innerHeight - top;
    const half = screen / cell / 2; // half the first screen, in cells
    // The wordmark row is centred on the first screen: its middle (stage y = mid - .5) sits at
    // the screen's middle. mid is large enough that the sheet still starts at or above the
    // hero's top edge.
    const mid = Math.max((minRows + 1) / 2, Math.ceil(half + .5));
    // The sheet keeps going below the first screen until the whole moon (logo) is on it,
    // so it is never cropped by the hero's bottom edge. Stage rows span [0, rows]; the
    // section shows [crop, rows - .5], plus a quarter cell of sky under the moon.
    const logoW = Math.min(MOON_D * 1.3, cols);
    const moonBottom = mid - MOON_TOP + logoW * 2 / 3;
    const crop = Math.round((mid - .5 - half) * 1000) / 1000;
    // At least one cell below the first screen, where the grid and moon fade out (hero.css).
    const rows = Math.max(Math.ceil(crop + half * 2 + 1.5), Math.ceil(moonBottom + .75));
    return {width, cols, cell, rows, mid, crop, screen: Math.round(screen), top: Math.round(top)};
}

export function Hero() {
    const sectionRef = useRef<HTMLElement>(null);
    const [grid, setGrid] = useState<Grid | null>(null);
    // The wordmark is not typed: it rises in once everything else on the first screen is typed
    // (right away when there is no typing intro). A passive effect, so the intro has started.
    const [wordmarkReady, setWordmarkReady] = useState(false);
    useEffect(() => onTypewriterSettled(() => setWordmarkReady(true)), []);

    useLayoutEffect(() => {
        const element = sectionRef.current;
        if (!element) return;
        const update = () => {
            const top = element.getBoundingClientRect().top + window.scrollY;
            const next = measureGrid(element.clientWidth, top);
            setGrid(prev => (prev && prev.width === next.width && prev.rows === next.rows && prev.mid === next.mid && prev.crop === next.crop && prev.screen === next.screen && prev.top === next.top ? prev : next));
        };
        update();
        const observer = new ResizeObserver(update);
        observer.observe(element);
        window.addEventListener('resize', update);
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', update);
        };
    }, []);

    const cols = grid?.cols ?? 9;
    const rows = grid?.rows ?? 5;
    const mid = grid?.mid ?? 3;
    const crop = grid?.crop ?? mid - 2;

    return (
        <section
            ref={sectionRef}
            className="hero"
            aria-label="해달 HAEDAL"
            style={{'--rows': rows, '--cols': cols, '--mid': mid, '--crop': crop, '--screen': grid?.screen ?? 800, '--hero-top': `${grid?.top ?? 0}px`} as CSSProperties}
        >
            <div className="hero-stage">
                {/* The track spans the stage; the moon sticks to the screen inside it (hero.css). */}
                <div className="hero-moon-track" aria-hidden="true">
                    <div className="hero-moon">
                        <DataMoon />
                    </div>
                </div>

                <div className="hero-grid">
                    <h1 className="sr-only">해달 HAEDAL</h1>
                </div>

                <div className={wordmarkReady ? 'hero-grid hero-ink is-ready' : 'hero-grid hero-ink'} aria-hidden="true" data-typewriter-skip="">
                    <Wordmark mid={mid} />
                </div>
            </div>
        </section>
    );
}

// One row spanning the stage; the letters' ink runs exactly from the page content's left edge to
// its right edge, lining up with the bootcamp photo rail (hero.css: --content-w).
// Drawn from the logo artwork (812 × 317 px reference, all coordinates in its pixels):
// HAE ◯☾ DAL in Pretendard 500 (cap height 88), a sun ring + crescent outline, a tilted orbit
// whose back half passes behind the sun, and the club's full name underneath.
// The viewBox is centred on the letters' middle (y 148), so they sit in the middle of the row.
const LETTERS = [
    {ch: 'H', x: 69},
    {ch: 'A', x: 162},
    {ch: 'E', x: 249},
    {ch: 'D', x: 526},
    {ch: 'A', x: 613},
    {ch: 'L', x: 701},
] as const;

const SUN = {cx: 390.5, cy: 147, r: 52.5};
// Crescent: the ring around (447, 147) r 52.5 minus a bite circle around (378.3, 147) r 80.7;
// the two meet at the horns (440, 95) / (440, 199).
const CRESCENT = 'M440 94.97A52.5 52.5 0 1 1 440 199.03A80.7 80.7 0 0 0 440 94.97Z';
const ORBIT = 'translate(414 152) rotate(-11.6)';

function Wordmark({mid}: {mid: number}) {
    let i = 0;
    const part = () => ({'--i': i++}) as CSSProperties;
    return (
        <div className="hero-wordmark" style={{gridRow: mid}}>
            <svg className="hero-logo" viewBox="77 14 687 268" aria-hidden="true">
                <defs>
                    {/* The orbit's far half goes behind the sun disc. */}
                    <mask id="hero-orbit-back" maskUnits="userSpaceOnUse" x="0" y="0" width="812" height="317">
                        <rect width="812" height="317" fill="#fff" />
                        <circle cx={SUN.cx} cy={SUN.cy} r={SUN.r + 3.5} fill="#000" />
                    </mask>
                </defs>
                {LETTERS.slice(0, 3).map(({ch, x}) => (
                    <text key={x} style={part()} x={x} y={192} className="hero-part hero-letter is-hae">{ch}</text>
                ))}
                <g className="hero-part" style={part()}>
                    <g className="hero-orbit">
                        <g mask="url(#hero-orbit-back)">
                            <path transform={ORBIT} d="M-149 0A149 30 0 0 1 149 0" />
                        </g>
                        <path transform={ORBIT} d="M149 0A149 30 0 0 1 -149 0" />
                    </g>
                    <g className="hero-symbol">
                        <circle className="is-hae" {...SUN} />
                        <path className="is-dal" d={CRESCENT} />
                    </g>
                </g>
                {LETTERS.slice(3).map(({ch, x}) => (
                    <text key={x} style={part()} x={x} y={192} className="hero-part hero-letter is-dal">{ch}</text>
                ))}
                <text style={part()} x={423.5} y={276} className="hero-part hero-tagline">경북대학교 IT대학 학술동아리 해달</text>
            </svg>
        </div>
    );
}
