import {PhotoPlaceholder} from './PhotoPlaceholder';
import {ABOUT, ABOUT_PHOTOS} from '../data/homeContent';
import {HomeHeading} from './HomeHeading';
import {Reveal} from './Reveal';

// A club photo, or the shared placeholder (camera icon + label) until the real photo is added.
function AboutPhoto({photo}: {photo: (typeof ABOUT_PHOTOS)[number]}) {
    return (
        <div className="photo">
            {photo.image ? <img src={photo.image} alt={photo.label} loading="lazy" decoding="async" /> : <PhotoPlaceholder label={photo.label} />}
        </div>
    );
}

// ABOUT HAEDAL: the pitch on the left, the club in a sentence on the right, the three things the club
// does together on a ruled line, and one photo for each of them running edge to edge.
export function About() {
    return (
        <section id="explore" className="about-section" aria-labelledby="about-title">
            <HomeHeading
                eyebrow="ABOUT HAEDAL"
                id="about-title"
                title={<>{ABOUT.title[0]}<br />{ABOUT.title[1]}</>}
                description={<>{ABOUT.lead} <strong>{ABOUT.highlight}</strong>{ABOUT.body}</>}
            />

            <Reveal className="about-pillars" delay={1}>
                {ABOUT.pillars.map(pillar => <span key={pillar}>{pillar}</span>)}
            </Reveal>

            <ul className="about-photos">
                {ABOUT_PHOTOS.map((photo, index) => (
                    <Reveal key={photo.label} as="li" delay={index}>
                        <AboutPhoto photo={photo} />
                    </Reveal>
                ))}
            </ul>
        </section>
    );
}
