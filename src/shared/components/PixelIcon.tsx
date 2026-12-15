import '../styles/PixelIcon.css';

export function ArrowIcon() {
    return (
        <svg className="pixel-icon arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
        </svg>
    );
}

export function StarIcon() {
    return (
        <svg className="pixel-icon" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 1v14M1 8h14M3.05 3.05l9.9 9.9M12.95 3.05l-9.9 9.9" stroke="currentColor" strokeWidth="1.8" />
        </svg>
    );
}

// Theme toggle: the sun (switch to light) and the moon (switch to dark).
export function SunIcon() {
    return (
        <svg className="pixel-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 .75v2M8 13.25v2M.75 8h2M13.25 8h2M2.87 2.87l1.42 1.42M11.71 11.71l1.42 1.42M2.87 13.13l1.42-1.42M11.71 4.29l1.42-1.42" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    );
}

export function MoonIcon() {
    return (
        <svg className="pixel-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
    );
}

// 해달 logo: an outlined circle (해) beside an outlined crescent (달). Logo units: sun ring at
// (0, 0) r 400 / 340, crescent = circle (400, 0) r 400 minus bite (0, 0) r 450, with its hole =
// circle (400, 0) r 340 minus (0, 0) r 510. Keep in sync with --symbol-mask in hero.css.
const HAEDAL_LOGO_PATH =
    'M-400 0a400 400 0 1 0 800 0a400 400 0 1 0-800 0Z' +
    'M-340 0a340 340 0 1 0 680 0a340 340 0 1 0-680 0Z' +
    'M253.125-372.06A400 400 0 1 1 253.125 372.06A450 450 0 0 0 253.125-372.06Z' +
    'M380.625-339.45A340 340 0 1 1 380.625 339.45A510 510 0 0 0 380.625-339.45Z';

export function HaedalLogo({className}: {className?: string}) {
    return (
        <svg className={className} viewBox="-400 -400 1200 800" aria-hidden="true">
            <path d={HAEDAL_LOGO_PATH} fill="currentColor" fillRule="evenodd" />
        </svg>
    );
}
