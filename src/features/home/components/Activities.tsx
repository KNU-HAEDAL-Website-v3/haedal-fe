import {useState, type CSSProperties} from 'react';
import {useInView} from '../hooks/useInView';
import {ACTIVITIES, ACTIVITY_KINDS} from '../data/homeContent';
import {ClubPhoto} from './ClubPhoto';
import {HomeHeading} from './HomeHeading';

const pad = (value: number) => String(value).padStart(2, '0');

// The club's regular events as a bento: the picked one's photo and story on the left, a departure
// board of every event on the right (hover or tap a row to pick it). Enters like the overview.
export function Activities() {
    const [bentoRef, inView] = useInView<HTMLDivElement>(.2);
    const [active, setActive] = useState(0);
    const current = ACTIVITIES[active];
    const kind = ACTIVITY_KINDS[current.kind];

    return (
        <section id="activities" className="section" aria-labelledby="activities-title">
            <HomeHeading eyebrow="ACTIVITIES" id="activities-title" title="주요 활동 및 행사" description="한 학기 동안 해달이 함께하는 일들이에요. 함께 배우고, 어울리고, 밤새 만들어요." />
            <div ref={bentoRef} className={inView ? 'bento activities is-in' : 'bento activities'} data-typewriter-skip="">
                <div className="cell activity-feature" style={{'--i': 0} as CSSProperties}>
                    {/* Keyed so the photo and text come in again when another event is picked. */}
                    <div key={active} className="activity-swap" aria-live="polite">
                        <ClubPhoto photo={current.photo} className="activity-photo" />
                        <div className="activity-text">
                            <div className="activity-title">
                                <h3>{current.name}</h3>
                                <span className="badge kind-badge" style={{'--kind': kind.color} as CSSProperties}>
                                    <span className="dot" />{kind.label} · {current.when}
                                </span>
                            </div>
                            <p>{current.description}</p>
                        </div>
                    </div>
                </div>
                <ol className="cell activity-board" style={{'--i': 1} as CSSProperties} aria-label="활동 목록">
                    {ACTIVITIES.map((activity, index) => (
                        <li key={activity.name}>
                            <button
                                type="button"
                                className={index === active ? 'activity-row is-active' : 'activity-row'}
                                aria-pressed={index === active}
                                onMouseEnter={() => setActive(index)}
                                onFocus={() => setActive(index)}
                                onClick={() => setActive(index)}
                            >
                                <span className="index-no">{pad(index + 1)}</span>
                                <strong>{activity.name}</strong>
                                <span className="mono activity-when">{activity.when}</span>
                            </button>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
