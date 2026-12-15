// First-visit typing intro: every piece of text on the first page is "typed" in, one character at a
// time. Logos and icons count as a few characters each and are wiped in when typing reaches them.
// Anything under [data-typewriter-skip] is left alone (the hero wordmark rises in once the intro
// settles, see onTypewriterSettled).
//
// Text is never mutated: untyped characters are painted transparent through the CSS Custom Highlight
// API (`::highlight(tw-hidden)` in global.css), so layout never shifts while typing and React keeps
// owning every node. Text is grouped by its nearest block-level ancestor; a block starts typing when it
// scrolls into view, and blocks that appear together start in a short stagger (document order).
//
// The intro only covers the page the visitor lands on. Leaving it (hash change) finishes everything
// at once. Reduced motion or a browser without highlights skips the whole thing.

const HIGHLIGHT = 'tw-hidden';
const START_DELAY = 200; // ms before the first block starts
const STAGGER = 47; // ms between blocks that start together
const MS_PER_CHAR = 17; // speed for short text
const MAX_BLOCK_MS = 500; // long blocks speed up so none takes longer than this
const MIN_MS_PER_CHAR = 2;
const SETTLE_LEAD = 300; // ms: settle this long before the last character is typed
const UNIT_WEIGHT = 3; // a logo / icon counts as this many characters
const ICON_MAX = 96; // px; larger SVGs are artwork (hero grid, pixels), not icons

type TextPart = {kind: 'text'; node: Text; range: Range};
type UnitPart = {kind: 'unit'; el: Element};
type Part = TextPart | UnitPart;

type Block = {
    el: Element;
    parts: Part[];
    state: 'waiting' | 'queued' | 'typing' | 'done';
    start: number;
    msPerChar: number;
    total: number;
};

let active = false;
// "Settled": the first screen is SETTLE_LEAD ms from fully typed (counting holds), or there was no
// intro at all. Fires once.
let settled = false;
// Holds: other typing (e.g. canvas art) the intro waits for, keyed by when it will end.
const holds = new Map<symbol, number>();
let recheck = () => {};
const settleListeners = new Set<() => void>();

function settle() {
    if (settled) return;
    settled = true;
    settleListeners.forEach(listener => listener());
    settleListeners.clear();
}

/** True while the first-visit intro is running (canvas art can join in). */
export function isTypewriterIntroActive() {
    return active;
}

export function isTypewriterSettled() {
    return settled || !active;
}

/** Runs `listener` once the first screen is fully typed (right away if there is no intro). */
export function onTypewriterSettled(listener: () => void) {
    if (isTypewriterSettled()) {
        listener();
        return () => {};
    }
    settleListeners.add(listener);
    return () => { settleListeners.delete(listener); };
}

/** Counts typing that ends at `endsAt` (performance.now() time) towards the intro; call the
 *  returned release when it is done (or cancelled). */
export function holdTypewriter(endsAt: number) {
    if (!active || settled) return () => {};
    const key = Symbol('hold');
    holds.set(key, endsAt);
    recheck();
    return () => {
        if (!holds.delete(key)) return;
        recheck();
    };
}

const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'TEMPLATE', 'svg', 'SVG', 'CANVAS']);

function isUnit(el: Element) {
    if (el.hasAttribute('data-typewriter-unit')) return true;
    if (el.tagName.toLowerCase() === 'svg') {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.width <= ICON_MAX && rect.height <= ICON_MAX;
    }
    return false;
}

function isBlockDisplay(el: Element) {
    const display = getComputedStyle(el).display;
    return display !== 'inline' && display !== 'contents';
}

function blockOf(node: Node, root: Element) {
    let el = node.parentElement;
    while (el && el !== root && !isBlockDisplay(el)) el = el.parentElement;
    return el ?? root;
}

function clipsText(el: Element) {
    const style = getComputedStyle(el);
    return style.backgroundClip === 'text' || style.getPropertyValue('-webkit-background-clip') === 'text';
}

export function startTypewriterIntro(root: Element = document.body) {
    if (active || settled) return () => {};
    if (typeof CSS === 'undefined' || !('highlights' in CSS) || typeof Highlight === 'undefined') return () => {};
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

    active = true;
    const highlight = new Highlight();
    CSS.highlights.set(HIGHLIGHT, highlight);

    const blocks = new Map<Element, Block>();
    const seen = new WeakSet<Node>();
    let queue: Block[] = [];
    let nextStart = performance.now() + START_DELAY;
    let frame = 0;

    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const block = blocks.get(entry.target);
            if (!block || block.state !== 'waiting') continue;
            block.state = 'queued';
            queue.push(block);
            observer.unobserve(entry.target);
        }
        if (queue.length) {
            // Same batch → document order, so the page reads top-left to bottom-right.
            queue.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
            const now = performance.now();
            nextStart = Math.max(nextStart, now);
            for (const block of queue) {
                block.start = nextStart;
                block.state = 'typing';
                nextStart += STAGGER;
            }
            queue = [];
            tick();
        }
    }, {rootMargin: '0px 0px -8% 0px'});

    function blockFor(el: Element) {
        let block = blocks.get(el);
        if (!block) {
            block = {el, parts: [], state: 'waiting', start: 0, msPerChar: MS_PER_CHAR, total: 0};
            blocks.set(el, block);
            observer.observe(el);
        }
        return block;
    }

    function addUnit(el: Element) {
        if (seen.has(el)) return;
        seen.add(el);
        el.setAttribute('data-tw', 'hidden');
        blockFor(blockOf(el, root)).parts.push({kind: 'unit', el});
    }

    // Collect text nodes and units under `node` that were not seen before.
    function collect(node: Node) {
        const walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
            acceptNode(current) {
                if (current.nodeType === Node.TEXT_NODE) {
                    return current.nodeValue?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
                }
                const el = current as Element;
                if (el.closest('[data-typewriter-skip]')) return NodeFilter.FILTER_REJECT;
                if (isUnit(el)) return NodeFilter.FILTER_ACCEPT;
                return SKIP.has(el.tagName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
            }
        });
        // The walker never yields its root; check it on its own.
        const nodes: Node[] = [];
        if (node.nodeType === Node.TEXT_NODE && node.nodeValue?.trim()) nodes.push(node);
        else if (node.nodeType === Node.ELEMENT_NODE && isUnit(node as Element)) nodes.push(node);
        else for (let next = walker.nextNode(); next; next = walker.nextNode()) nodes.push(next);

        for (const current of nodes) {
            if (current.nodeType !== Node.TEXT_NODE) {
                addUnit(current as Element);
                continue;
            }
            if (seen.has(current)) continue;
            const parent = current.parentElement;
            if (!parent || SKIP.has(parent.tagName)) continue;
            if (parent.closest('[data-typewriter-skip]')) continue;
            // Text painted through background-clip ignores the highlight colour: wipe the element instead.
            if (clipsText(parent)) {
                addUnit(parent);
                continue;
            }
            seen.add(current);
            const text = current as Text;
            const range = document.createRange();
            range.selectNodeContents(text);
            highlight.add(range);
            blockFor(blockOf(text, root)).parts.push({kind: 'text', node: text, range});
        }
    }

    collect(root);

    // Content rendered a moment later (measured layouts, data) joins the intro too.
    const mutations = new MutationObserver(records => {
        for (const record of records) record.addedNodes.forEach(collect);
    });
    mutations.observe(root, {childList: true, subtree: true});

    function weight(part: Part) {
        return part.kind === 'unit' ? UNIT_WEIGHT : part.node.length;
    }

    function revealUnit(el: Element) {
        if (el.getAttribute('data-tw') !== 'hidden') return;
        el.setAttribute('data-tw', 'typing');
        window.setTimeout(() => el.removeAttribute('data-tw'), 400);
    }

    function finishBlock(block: Block) {
        for (const part of block.parts) {
            if (part.kind === 'unit') revealUnit(part.el);
            else highlight.delete(part.range);
        }
        block.state = 'done';
    }

    recheck = checkSettled;

    function tick() {
        if (!frame) frame = requestAnimationFrame(step);
    }

    function step(now: number) {
        frame = 0;
        let running = false;
        for (const block of blocks.values()) {
            if (block.state !== 'typing') continue;
            measure(block);
            running = true;
            if (now < block.start) continue;
            let budget = Math.floor((now - block.start) / block.msPerChar);
            let complete = true;
            for (const part of block.parts) {
                if (part.kind === 'unit') {
                    if (budget >= UNIT_WEIGHT) {
                        budget -= UNIT_WEIGHT;
                        revealUnit(part.el);
                        continue;
                    }
                    complete = false;
                    break;
                }
                const length = part.node.length;
                if (!part.node.isConnected) continue;
                const typed = Math.min(length, budget);
                budget -= typed;
                if (typed >= length) {
                    highlight.delete(part.range);
                    continue;
                }
                complete = false;
                part.range.setStart(part.node, typed);
                part.range.setEnd(part.node, length);
                // Re-adding tells the highlight registry the range moved.
                highlight.delete(part.range);
                highlight.add(part.range);
                break;
            }
            if (complete) finishBlock(block);
        }
        checkSettled(now);
        // Keep ticking while typing, or while waiting to settle ahead of a hold's end.
        if (running || (!settled && holds.size)) tick();
    }

    function measure(block: Block) {
        if (block.total) return;
        block.total = block.parts.reduce((sum, part) => sum + weight(part), 0);
        block.msPerChar = Math.max(MIN_MS_PER_CHAR, Math.min(MS_PER_CHAR, MAX_BLOCK_MS / Math.max(1, block.total)));
    }

    // Settles SETTLE_LEAD ms before the last running block or hold is due to finish.
    function checkSettled(now = performance.now()) {
        if (settled) return;
        let end = -Infinity;
        for (const block of blocks.values()) {
            if (block.state !== 'typing' && block.state !== 'queued') continue;
            measure(block);
            end = Math.max(end, block.start + block.total * block.msPerChar);
        }
        for (const holdEnd of holds.values()) end = Math.max(end, holdEnd);
        if (now >= end - SETTLE_LEAD) settle();
        else if (!frame) tick();
    }

    function stop() {
        if (!active) return;
        active = false;
        cancelAnimationFrame(frame);
        observer.disconnect();
        mutations.disconnect();
        for (const block of blocks.values()) if (block.state !== 'done') finishBlock(block);
        CSS.highlights.delete(HIGHLIGHT);
        window.removeEventListener('hashchange', stop);
        recheck = () => {};
        settle();
    }

    window.addEventListener('hashchange', stop);
    return stop;
}
