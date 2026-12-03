import type {ReactNode} from 'react';
import {Reveal} from './Reveal';

// The ABOUT HAEDAL heading, shared by every home section: a yellow eyebrow over the title on the left,
// a short description (and any extra, like a legend) on the right, each fading up once.
export function HomeHeading({eyebrow, title, description, id, aside, className}: {
    eyebrow: string;
    title: ReactNode;
    description?: ReactNode;
    id?: string;
    aside?: ReactNode;
    className?: string;
}) {
    return (
        <div className={className ? `split-heading home-heading ${className}` : 'split-heading home-heading'}>
            <Reveal>
                <p className="kicker">{eyebrow}</p>
                <h2 id={id} className="headline">{title}</h2>
            </Reveal>
            {(description || aside) && (
                <Reveal className="split-heading-side" delay={1}>
                    {description && <p className="lede">{description}</p>}
                    {aside}
                </Reveal>
            )}
        </div>
    );
}
