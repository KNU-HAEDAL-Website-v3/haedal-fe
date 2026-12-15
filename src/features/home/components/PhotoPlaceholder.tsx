// The look every photo slot shares until its real photo is added: a navy card with a camera icon
// and a label (set by the ABOUT HAEDAL photos; activities, bootcamp and news use it too).
export function PhotoPlaceholder({label}: {label: string}) {
    return (
        <span className="photo-placeholder" role="img" aria-label={`${label} 사진 자리`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M4 7.5h3l1.6-2.5h6.8L17 7.5h3v11H4z" strokeLinejoin="round" />
                <circle cx="12" cy="13" r="3.4" />
            </svg>
            <span className="photo-placeholder-label">{label}</span>
        </span>
    );
}
