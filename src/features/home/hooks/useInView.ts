import {useEffect, useRef, useState} from 'react';

// Flips to true once the element scrolls into view, so entrance animations play a single time.
// An element that is already above the trigger line (e.g. the page reloaded scrolled past it)
// counts as seen too, so it never stays stuck in its hidden pre-entrance state.
export function useInView<T extends Element>(threshold = .3, rootMargin = '0px') {
    const ref = useRef<T>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element || inView) return;
        const observer = new IntersectionObserver(([entry]) => {
            const passed = entry.rootBounds !== null && entry.boundingClientRect.top < entry.rootBounds.top;
            if (!entry.isIntersecting && !passed) return;
            setInView(true);
            observer.disconnect();
        }, {threshold, rootMargin});
        observer.observe(element);
        return () => observer.disconnect();
    }, [inView, threshold, rootMargin]);

    return [ref, inView] as const;
}
