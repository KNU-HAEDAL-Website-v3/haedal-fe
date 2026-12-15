import {useEffect, useRef, useState} from 'react';

// Pins a section while its row of cards slides from right to left with the scroll.
// The track is taller than the screen by `travel` (the distance the row has to move); its stage sticks
// to the screen (CSS) while the page scrolls through it, and the row moves 1:1 with the scroll.
// Per frame this only reads the track's position and writes one transform, so it stays smooth on phones.
// With reduced motion nothing pins: the row is a plain sideways scroller (sections.css).
export function useHorizontalPin<T extends HTMLElement, R extends HTMLElement>() {
    const trackRef = useRef<T>(null);
    const rowRef = useRef<R>(null);
    const [travel, setTravel] = useState(0);

    useEffect(() => {
        const track = trackRef.current;
        const row = rowRef.current;
        if (!track || !row || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        let distance = 0;
        let padTop = 0; // the track's top padding: the stage only sticks once that has scrolled past
        let frame = 0;
        let last = -1;

        // How far the row must move for its last card to end at the right edge of the page content.
        const measure = () => {
            const lastCard = row.lastElementChild as HTMLElement | null;
            if (!lastCard) return;
            const padRight = parseFloat(getComputedStyle(row).paddingRight) || 0;
            padTop = parseFloat(getComputedStyle(track).paddingTop) || 0;
            distance = Math.max(0, Math.round(lastCard.offsetLeft + lastCard.offsetWidth + padRight - row.clientWidth));
            setTravel(distance);
            last = -1;
            update();
        };

        const update = () => {
            frame = 0;
            if (!distance) return;
            const progress = Math.min(1, Math.max(0, -(track.getBoundingClientRect().top + padTop) / distance));
            const x = Math.round(progress * distance);
            if (x === last) return;
            last = x;
            row.style.transform = `translate3d(${-x}px, 0, 0)`;
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(row);
        window.addEventListener('scroll', onScroll, {passive: true});
        window.addEventListener('resize', measure);
        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', measure);
            cancelAnimationFrame(frame);
            row.style.transform = '';
        };
    }, []);

    return {trackRef, rowRef, travel};
}
