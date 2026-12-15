import type {CSSProperties, ReactNode} from 'react';
import {useInView} from '../hooks/useInView';

// Fades its content up once, the first time it scrolls into view (sections.css: .reveal).
// Only opacity and transform change, so it stays cheap on phones.
export function Reveal({children, className, delay = 0, as: Tag = 'div'}: {
    children: ReactNode;
    className?: string;
    /** Stagger step (0, 1, 2…), multiplied in CSS. */
    delay?: number;
    as?: 'div' | 'li';
}) {
    const [ref, inView] = useInView<HTMLDivElement & HTMLLIElement>(.15, '0px 0px -8% 0px');
    const classes = ['reveal', inView && 'is-in', className].filter(Boolean).join(' ');
    return (
        <Tag ref={ref} className={classes} style={{'--d': delay} as CSSProperties}>
            {children}
        </Tag>
    );
}
