import type {CSSProperties} from 'react';
import {ACTIVITY_KINDS, YEARLY_SCHEDULE} from '../data/homeContent';
import {HomeHeading} from './HomeHeading';
import {Reveal} from './Reveal';

// The club year at a glance on a white band: two terms of six months, each month with its events.
export function YearlySchedule({calendarHref}: {calendarHref?: string}) {
    return (
        <section id="schedule" className="home-band" aria-labelledby="schedule-title">
            <div className="home-inner">
                <HomeHeading
                    eyebrow="YEARLY SCHEDULE"
                    id="schedule-title"
                    title="해달을 더 즐겁게"
                    description="두 학기 동안 이어지는 해달의 1년을 한눈에 확인해 보세요."
                    aside={(
                        <ul className="schedule-legend" aria-label="분류">
                            {Object.values(ACTIVITY_KINDS).map(kind => (
                                <li key={kind.label} style={{'--c': kind.color} as CSSProperties}>{kind.label}</li>
                            ))}
                        </ul>
                    )}
                />

                {YEARLY_SCHEDULE.map((term, termIndex) => (
                    <Reveal key={term.term} className="schedule-term" delay={termIndex}>
                        <h3>{term.term}</h3>
                        <ol className="schedule-months">
                            {term.months.map(month => (
                                <li key={month.month}>
                                    <span className="schedule-month">{month.month}월</span>
                                    <ul>
                                        {month.events.map(event => (
                                            <li key={event.name} style={{'--c': ACTIVITY_KINDS[event.kind].color} as CSSProperties}>
                                                {event.name}
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                            ))}
                        </ol>
                    </Reveal>
                ))}
                {calendarHref && <p className="schedule-note">자세한 날짜는 <a href={calendarHref}>일정</a>에서 확인할 수 있어요.</p>}
            </div>
        </section>
    );
}
