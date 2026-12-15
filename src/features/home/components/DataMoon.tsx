import {useEffect, useRef} from 'react';
import {holdTypewriter, isTypewriterIntroActive} from '../../../shared/lib/typewriter';

// 데이터 달 (Data Moon): the club logo — a full circle (해) on the left and a crescent (달) on
// the right — drawn as a big silhouette filled with lines of real Python / JavaScript code at
// 11px. The code flows as one continuous stream through a monospace character grid, using only
// cells that lie fully inside the logo, so the shape is drawn by the text alone: no outline, no
// fill, no glyph cut at the edge. Each character is shaded with a rim light: the sun and the crescent
// each glow along their own edges, with the brightest highlight right on the edge. Static: it only redraws on resize and once the web font has loaded.

// Logo geometry in logo units (measured from the official mark):
//   sun     — circle at (0, 0), r 400
//   moon    — circle at (400, 0), r 400, minus a "bite" circle at (0, 0), r 450
// Bounding box: x −400..800, y −400..400 → 1200 × 800 (3:2, must match .hero-moon in hero.css).
const SUN = {x: 0, y: 0, r: 400};
const MOON = {x: 400, y: 0, r: 400};
const BITE = {x: 0, y: 0, r: 450};
const BOX = {x: -400, y: -400, w: 1200, h: 800};


const FONT_SIZE = 11;
const LINE_HEIGHT = 14;

const CODE = `import numpy as np
from dataclasses import dataclass, field

@dataclass
class Member:
    name: str
    track: str
    commits: list[int] = field(default_factory=list)

    def streak(self) -> int:
        best = cur = 0
        for c in self.commits:
            cur = cur + 1 if c > 0 else 0
            best = max(best, cur)
        return best

def train(model, loader, epochs=10, lr=3e-4):
    opt = torch.optim.AdamW(model.parameters(), lr=lr)
    for epoch in range(epochs):
        for x, y in loader:
            loss = F.cross_entropy(model(x), y)
            opt.zero_grad()
            loss.backward()
            opt.step()
        print(f"epoch {epoch}: loss={loss.item():.4f}")

const haedal = createClub({ name: 'HAEDAL', since: 2015 });

export async function fetchSchedule(week) {
  const res = await fetch(\`/api/schedule?week=\${week}\`);
  if (!res.ok) throw new Error('failed to load schedule');
  return (await res.json()).filter(e => e.public);
}

function useInView(ref, options = {}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), options);
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
  return visible;
}

def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

const tracks = ['web', 'ai', 'algorithm', 'security', 'game'];
for (const track of tracks) {
  studies.get(track)?.forEach(s => s.members.push(newbie));
}

with open("members.csv", encoding="utf-8") as f:
    rows = [line.strip().split(",") for line in f]
    active = {r[0]: r[2] for r in rows if r[3] == "Y"}

app.get('/api/members/:id', async (req, res) => {
  const member = await db.member.findUnique({ where: { id: req.params.id } });
  res.json(member ?? { error: 'not found' });
});

def dijkstra(graph, src):
    dist = {v: float("inf") for v in graph}
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist

export const debounce = (fn, ms = 200) => {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
};
`.split('\n');

const KEYWORDS = new Set([
    'import', 'from', 'as', 'class', 'def', 'return', 'for', 'in', 'if', 'elif', 'else', 'while', 'with',
    'continue', 'const', 'let', 'function', 'export', 'async', 'await', 'throw', 'new', 'of', 'true', 'false',
    'null', 'None', 'True', 'False', 'and', 'or', 'not', 'is', 'lambda', 'yield'
]);

type Tone = 'text' | 'keyword' | 'string' | 'number' | 'comment' | 'punct';

const TONE_COLOR: Record<Tone, string> = {
    text: '#C9D3E8',
    keyword: '#7FA6FF',
    string: '#9FC0FF',
    number: '#3D7BFF',
    comment: '#5B6683',
    punct: '#8E9AB6'
};
// Light mode (html[data-theme="light"]): dark ink on the white page, the highlight pushed toward black.
const TONE_COLOR_LIGHT: Record<Tone, string> = {
    text: '#3A3F4E',
    keyword: '#2F6BF0',
    string: '#4A7BEF',
    number: '#1F4FD8',
    comment: '#A0A6B6',
    punct: '#6A7184'
};
const isLightTheme = () => document.documentElement.dataset.theme === 'light';

// Tiny tokenizer: enough to give the code a little syntax color.
const TOKEN_RE = /(#.*$|\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d[\d_.e-]*\b)|([A-Za-z_]\w*)|(\s+)|(.)/g;

// The whole source as one continuous character stream (indentation and blank lines dropped,
// runs of spaces collapsed, lines joined by a single space) with a tone per character, so the
// silhouette fills densely with no empty patches.
const STREAM = (() => {
    const chars: string[] = [];
    const tones: Tone[] = [];
    for (const raw of CODE) {
        const line = raw.trim().replace(/\s+/g, ' ');
        if (!line) continue;
        if (chars.length) { chars.push(' '); tones.push('text'); }
        for (const m of line.matchAll(TOKEN_RE)) {
            const [text, comment, str, num, word, space] = m;
            const tone: Tone = comment ? 'comment' : str ? 'string' : num ? 'number'
                : word ? (KEYWORDS.has(word) ? 'keyword' : 'text') : space ? 'text' : 'punct';
            for (const ch of text) { chars.push(ch); tones.push(tone); }
        }
    }
    return {chars, tones};
})();

type Circle = {x: number; y: number; r: number};
const inCircle = (c: Circle, x: number, y: number) => (x - c.x) ** 2 + (y - c.y) ** 2 <= c.r * c.r;
// Inside the logo: the sun, or the moon outside the bite.
const inLogo = (x: number, y: number) => inCircle(SUN, x, y) || (inCircle(MOON, x, y) && !inCircle(BITE, x, y));

// Rim lighting: the sun and the crescent are each lit along their own edges (the crescent on
// both its outer arc and its inner bite): a wide bright band all the way round plus a sharp
// highlight right on the edge, over a dimmer interior. The mark dims somewhat toward the
// bottom of the first screen (its middle row), and the rim light fades out along the lower
// edges. Returns 0 (deep shadow) .. 1 (highlight).
const RIM_WIDTH = 190; // wide band of light
const EDGE_WIDTH = 30; // sharp highlight on the very edge
function shade(x: number, y: number) {
    const dSun = Math.hypot(x - SUN.x, y - SUN.y);
    const depth = Math.max(0, dSun <= SUN.r
        ? SUN.r - dSun
        : Math.min(MOON.r - Math.hypot(x - MOON.x, y - MOON.y), Math.hypot(x - BITE.x, y - BITE.y) - BITE.r));
    const rim = Math.exp(-depth / RIM_WIDTH);
    const edge = Math.exp(-depth / EDGE_WIDTH);
    // 0 at the top of the mark → 1 from its middle row down.
    const v = Math.min(1, Math.max(0, (y - BOX.y) / (-BOX.y)));
    const lift = v * v * (3 - 2 * v);
    // 0 at the middle row → 1 at the bottom: the rim light fades out so the lower edges stay dark.
    const b = Math.min(1, Math.max(0, y / (BOX.y + BOX.h)));
    const rimFade = 1 - .85 * b * b * (3 - 2 * b);
    // Overall brightness: full.
    return Math.min(1, (.08 + (1.2 * rim + .7 * edge) * rimFade) * (1 - .6 * lift));
}

const SHADE_LEVELS = 14;
// Opacity per shade level: near-invisible in the shadow, full at the highlight.
const levelAlpha = (level: number) => .06 + .94 * (level / SHADE_LEVELS);
// The brightest levels are pushed toward white so the highlight glows.
function levelColor(hex: string, level: number, light = false) {
    const k = Math.max(0, (level / SHADE_LEVELS - .45) / .55) * .85;
    if (!k) return hex;
    const n = parseInt(hex.slice(1), 16);
    const toward = light ? 0 : 255;
    const mix = (v: number) => Math.round(v + (toward - v) * k);
    return `rgb(${mix(n >> 16)}, ${mix((n >> 8) & 255)}, ${mix(n & 255)})`;
}

const TYPE_DELAY = 300; // ms
const TYPE_DURATION = 1730; // ms to type the whole silhouette
const ROW_JITTER = 14; // characters a row may lag behind the leading row

// Scroll: the moon is pinned to the screen by CSS (position: sticky, hero.css), and the code is
// backspaced away in many places at once: every row is cut into short chunks, and each chunk loses
// characters from its right end during its own slice of the scroll. The
// slices are scattered, so the code vanishes all over the shape. Scrolling back up types it in again.
const ERASE_DISTANCE = .75; // fraction of the viewport height scrolled to erase everything
const ERASE_EASE = .2; // per-frame catch-up toward the scroll target, so deletion reads as typing
const FADE_DISTANCE = ERASE_DISTANCE; // fraction of the viewport height scrolled to fade the mark out
const CHUNK_MIN = 8, CHUNK_MAX = 26; // characters per independently erased chunk
const CHUNK_DUR_MIN = .18, CHUNK_DUR_MAX = .38; // share of the erase progress one chunk takes

// Stable noise in [0, 1).
function rowNoise(r: number, salt = 0) {
    const n = Math.sin(r * 91.7 + salt * 57.3 + 12.3) * 43758.5453;
    return n - Math.floor(n);
}

type Cell = {col: number; x: number; ch: string; tone: Tone; level: number};
// start / dur: the chunk's slice of the erase progress (0..1).
type Chunk = {cells: Cell[]; start: number; dur: number};
type Row = {index: number; y: number; chunks: Chunk[]};
type Layout = {cssW: number; cssH: number; cols: number; charW: number; rows: Row[]};

// Cut a row into chunks: at gaps in the shape, and every CHUNK_MIN..CHUNK_MAX characters.
function chunkRow(cells: Cell[], rowIndex: number): Chunk[] {
    const chunks: Chunk[] = [];
    let current: Cell[] = [];
    let size = 0;
    const close = () => {
        if (!current.length) return;
        const salt = chunks.length + 1;
        const dur = CHUNK_DUR_MIN + rowNoise(rowIndex, salt * 3) * (CHUNK_DUR_MAX - CHUNK_DUR_MIN);
        chunks.push({cells: current, start: rowNoise(rowIndex, salt * 7) * (1 - dur), dur});
        current = [];
    };
    cells.forEach((cell, n) => {
        if (current.length && (cell.col !== cells[n - 1].col + 1 || current.length >= size)) close();
        if (!current.length) size = CHUNK_MIN + Math.floor(rowNoise(rowIndex, n * 13 + 5) * (CHUNK_MAX - CHUNK_MIN));
        current.push(cell);
    });
    close();
    return chunks;
}

// Softness baked into the cached code (CSS px blur σ): the code reads as texture rather than crisp
// text. Full brightness (no dimming).
const BASE_BLUR = .9;
const BRIGHTNESS = 1;

export function DataMoon() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;
        const fontFamily = getComputedStyle(document.documentElement).getPropertyValue('--font-mono').trim() || 'monospace';
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // First visit: the code is typed into the shape left to right. The intro waits for it
        // before it settles (the wordmark rises after that).
        let typeStart = isTypewriterIntroActive() ? performance.now() + TYPE_DELAY : -1;
        const release = typeStart < 0 ? () => {} : holdTypewriter(typeStart + TYPE_DURATION);
        let frame = 0;
        // Full code render, rebuilt when the layout or dpr changes.
        const codeCache = document.createElement('canvas');
        const cache: {layout: Layout | null; dpr: number; light: boolean} = {layout: null, dpr: 0, light: false};
        let layout: Layout | null = null;
        let erase = 0; // drawn erase amount: 0 → all code, 1 → all erased
        let eraseTarget = 0; // from the scroll position

        // Flow the stream through the shape row by row, like text wrapped into it. Depends only on
        // the size, so it is built once per resize and reused by every frame. Rows without code are
        // dropped.
        const build = (): Layout | null => {
            const cssW = canvas.clientWidth, cssH = canvas.clientHeight;
            if (!cssW || !cssH) return null;
            ctx.font = `400 ${FONT_SIZE}px ${fontFamily}`;
            const charW = ctx.measureText('M').width;
            const u = BOX.w / cssW; // CSS px → logo units
            const cols = Math.floor(cssW / charW), rowCount = Math.floor(cssH / LINE_HEIGHT);
            const ox = (cssW - cols * charW) / 2, oy = (cssH - rowCount * LINE_HEIGHT) / 2;
            // A cell is used only when all four corners are inside the logo, so no glyph is cut.
            const cellIn = (cx: number, cy: number) => {
                const x0 = BOX.x + cx * u, y0 = BOX.y + cy * u;
                const x1 = x0 + charW * u, y1 = y0 + LINE_HEIGHT * u;
                return inLogo(x0, y0) && inLogo(x1, y0) && inLogo(x0, y1) && inLogo(x1, y1);
            };
            const {chars, tones} = STREAM;
            const rows: Row[] = [];
            let i = 0;
            for (let r = 0; r < rowCount; r++) {
                const cy = oy + r * LINE_HEIGHT;
                const cells: Cell[] = [];
                let inSegment = false;
                for (let c = 0; c < cols; c++) {
                    const cx = ox + c * charW;
                    if (!cellIn(cx, cy)) { inSegment = false; continue; }
                    // Skip a space at the start of a segment so every edge starts on a glyph.
                    if (!inSegment && chars[i % chars.length] === ' ') i++;
                    inSegment = true;
                    const ch = chars[i % chars.length], tone = tones[i % chars.length];
                    i++;
                    const lx = BOX.x + (cx + charW / 2) * u, ly = BOX.y + (cy + LINE_HEIGHT / 2) * u;
                    cells.push({col: c, x: cx, ch, tone, level: Math.round(shade(lx, ly) * SHADE_LEVELS)});
                }
                if (cells.length) rows.push({index: r, y: cy, chunks: chunkRow(cells, r)});
            }
            return {cssW, cssH, cols, charW, rows};
        };

        // progress: typing intro, 0 → nothing typed, 1 → the whole shape.
        const draw = (progress = 1) => {
            if (!layout) return;
            const {cssW, cssH} = layout;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const pxW = Math.round(cssW * dpr), pxH = Math.round(cssH * dpr);
            if (canvas.width !== pxW || canvas.height !== pxH) {
                canvas.width = pxW;
                canvas.height = pxH;
            }
            // The full code is rendered once per layout (thousands of fillText calls); each frame only
            // copies it and clears the characters that are not typed yet or already backspaced.
            // The soft look is baked in here too: blurring per frame (a CSS filter on the canvas, or
            // ctx.filter) re-ran a full-screen blur on the GPU every scroll frame.
            const light = isLightTheme();
            if (cache.layout !== layout || cache.dpr !== dpr || cache.light !== light) {
                const sharp = document.createElement('canvas');
                sharp.width = pxW;
                sharp.height = pxH;
                const sharpCtx = sharp.getContext('2d');
                const c = codeCache.getContext('2d');
                if (c && sharpCtx) {
                    codeCache.width = pxW;
                    codeCache.height = pxH;
                    // Paint sharp, then blur the whole thing in ONE drawImage (a filter set before
                    // paintCode would run a separate blur for every fillText call).
                    sharpCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
                    paintCode(sharpCtx, 1, 0);
                    c.filter = `blur(${BASE_BLUR * dpr}px) brightness(${BRIGHTNESS})`;
                    c.drawImage(sharp, 0, 0);
                    c.filter = 'none';
                }
                cache.layout = layout;
                cache.dpr = dpr;
                cache.light = light;
            }
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, pxW, pxH);
            ctx.drawImage(codeCache, 0, 0);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            clearHidden(ctx, progress);
        };

        // Clears (in CSS px) every cell that paintCode would skip at this typing progress and erase
        // amount: the tail of each chunk, from its first hidden cell to its end (chunks are contiguous).
        const clearHidden = (c: CanvasRenderingContext2D, progress: number) => {
            if (!layout) return;
            const {cols, rows, charW} = layout;
            for (const row of rows) {
                const limit = progress >= 1 ? Infinity : progress * (cols + ROW_JITTER) - rowNoise(row.index) * ROW_JITTER;
                for (const chunk of row.chunks) {
                    const t = erase <= 0 ? 0 : Math.min(1, Math.max(0, (erase - chunk.start) / chunk.dur));
                    let first = t >= 1 ? 0 : Math.round(chunk.cells.length * (1 - t));
                    while (first > 0 && chunk.cells[first - 1].col >= limit) first--;
                    if (first >= chunk.cells.length) continue;
                    const x0 = chunk.cells[first].x;
                    const x1 = chunk.cells[chunk.cells.length - 1].x + charW;
                    c.clearRect(x0, row.y, x1 - x0, LINE_HEIGHT);
                }
            }
        };

        // eraseAmount: the erase progress to paint with (0 for the cached full render).
        const paintCode = (c: CanvasRenderingContext2D, progress: number, eraseAmount = erase) => {
            const erase = eraseAmount;
            if (!layout) return;
            const {cols, rows} = layout;
            c.font = `400 ${FONT_SIZE}px ${fontFamily}`;
            c.textAlign = 'left';
            c.textBaseline = 'middle';
            const light = isLightTheme();
            const palette = light ? TONE_COLOR_LIGHT : TONE_COLOR;

            // Every chunk is backspaced from its right end during its own slice of the erase progress.

            rows.forEach(row => {
                // While typing, every row is typed left to right at the same time; each row starts a
                // few characters early or late (stable per row) so the edge reads as typing.
                const limit = progress >= 1 ? Infinity : progress * (cols + ROW_JITTER) - rowNoise(row.index) * ROW_JITTER;
                const cy = row.y + LINE_HEIGHT / 2;
                for (const chunk of row.chunks) {
                    const t = erase <= 0 ? 0 : Math.min(1, Math.max(0, (erase - chunk.start) / chunk.dur));
                    const keep = t >= 1 ? 0 : Math.round(chunk.cells.length * (1 - t));
                    if (!keep) continue;
                    let run = '', runX = 0, runKey = '';
                    const flush = () => {
                        if (!run) return;
                        const [tone, level] = runKey.split('|');
                        c.globalAlpha = levelAlpha(+level);
                        c.fillStyle = levelColor(palette[tone as Tone], +level, light);
                        c.fillText(run, runX, cy);
                        run = '';
                    };
                    for (let n = 0; n < keep; n++) {
                        const cell = chunk.cells[n];
                        if (cell.col >= limit) break;
                        // Consecutive characters with the same color and shade are drawn as one run.
                        const key = `${cell.tone}|${cell.level}`;
                        if (run && key !== runKey) flush();
                        if (!run) { runX = cell.x; runKey = key; }
                        run += cell.ch;
                    }
                    flush();
                }
            });

            c.globalAlpha = 1;
        };

        const animate = (now: number) => {
            frame = 0;
            let again = false;
            // Ease the drawn erase toward the scroll target, so characters go a few at a time.
            if (erase !== eraseTarget) {
                const next = erase + (eraseTarget - erase) * (reduceMotion ? 1 : ERASE_EASE);
                erase = Math.abs(eraseTarget - next) < .0015 ? eraseTarget : next;
                again = erase !== eraseTarget;
            }
            let progress = 1;
            if (typeStart >= 0) {
                const t = Math.max(0, (now - typeStart) / TYPE_DURATION);
                if (t >= 1) {
                    typeStart = -1;
                    release();
                } else {
                    progress = t;
                    again = true;
                }
            }
            // Fully faded out (scrolled past the hero): nothing on screen to redraw.
            if (canvas.style.opacity !== '0') draw(progress);
            if (again) frame = requestAnimationFrame(animate);
        };

        const render = () => {
            if (!frame) frame = requestAnimationFrame(animate);
        };

        const relayout = () => {
            layout = build();
            render();
        };

        // Scroll → erase target, measured from the top of the page, so the first scroll tick
        // already starts backspacing (not only after the header above the hero has scrolled past).
        const onScroll = () => {
            const scrolled = Math.max(0, window.scrollY);
            // A zero-height window (hidden or not yet laid out) would turn these into NaN.
            const viewport = Math.max(1, window.innerHeight);
            const target = Math.min(1, scrolled / (viewport * ERASE_DISTANCE));
            // The sun and moon fade out along with the backspacing (gone once it is all erased).
            const fade = 1 - Math.min(1, scrolled / (viewport * FADE_DISTANCE));
            canvas.style.opacity = String(fade * fade * (3 - 2 * fade));
            eraseTarget = target;
            // Always redraw: the erase follows the scroll.
            render();
        };

        const observer = new ResizeObserver(relayout);
        observer.observe(canvas);
        // Theme switch: repaint the cached code in the other palette.
        const themeObserver = new MutationObserver(render);
        themeObserver.observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
        window.addEventListener('scroll', onScroll, {passive: true});
        window.addEventListener('resize', onScroll);
        window.addEventListener('resize', relayout);
        onScroll();
        erase = eraseTarget; // landing mid-page (reload): start in place, no backspacing on load
        relayout();
        let cancelled = false;
        document.fonts?.ready.then(() => { if (!cancelled) relayout(); });
        return () => {
            cancelled = true;
            cancelAnimationFrame(frame);
            release();
            observer.disconnect();
            themeObserver.disconnect();
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            window.removeEventListener('resize', relayout);
        };
    }, []);

    return <canvas ref={canvasRef} className="hero-moon-canvas" aria-hidden="true" />;
}
