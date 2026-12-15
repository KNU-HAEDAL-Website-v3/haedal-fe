import type {CSSProperties} from 'react';
import {getUpcomingEvents} from '../data/events';
import {NEWS} from '../data/news';
import {useInView} from '../hooks/useInView';
import {koreaToday} from '../lib/date';
import {NewsDialog} from './dialogs/NewsDialog';
import {useModal} from '../../../shared/hooks/useModal';
import {PhotoPlaceholder} from './PhotoPlaceholder';
import {CLUB_GROUPS} from '../data/homeContent';
import {useHorizontalPin} from '../hooks/useHorizontalPin';
import {HomeHeading} from './HomeHeading';

const pad = (value: number) => String(value).padStart(2, '0');
const SCHEDULE_CARDS = 3;

// A heading over a row of same-size 3:4 cards: the 소모임 card, the news and the upcoming schedule.
// The section pins to the screen while the row slides from right to left with the scroll
// (useHorizontalPin); the cards rise in one after another the first time it comes into view.
export function ClubRail({calendarHref}: {calendarHref: string}) {
    const modal = useModal();
    const events = getUpcomingEvents(koreaToday(), SCHEDULE_CARDS);
    const [railRef, inView] = useInView<HTMLDivElement>(.25);
    const {trackRef, rowRef, travel} = useHorizontalPin<HTMLElement, HTMLDivElement>();
    let order = 0;
    const enter = () => ({'--i': order++} as CSSProperties);

    return (
        <section
            ref={trackRef}
            className="section club-rail-section"
            id="news-rail"
            aria-labelledby="club-rail-title"
            style={{'--travel': `${travel}px`} as CSSProperties}
        >
            <div ref={railRef} className={inView ? 'club-rail is-in' : 'club-rail'} data-typewriter-skip="">
                <HomeHeading
                    eyebrow="NEWS"
                    id="club-rail-title"
                    title={<>함께 모여 만든 이야기<br />다음 만남까지 이어지게</>}
                    description="소모임과 최근 소식, 다가오는 일정을 모았어요. 카드를 눌러 자세히 볼 수 있어요."
                />
                <div ref={rowRef} className="club-rail-row">
                    <div className="club-rail-card is-club" style={enter()}>
                        <span className="club-rail-visual is-club">
                            {CLUB_GROUPS.map((track, index) => (
                                <span
                                    key={track.name}
                                    className="club-rail-chip"
                                    style={{'--photo-color': track.color, '--ink': track.ink ?? '#fff', '--i': index} as CSSProperties}
                                >
                                    {track.name}
                                </span>
                            ))}
                        </span>
                        <span className="club-rail-text">
                            <span className="club-rail-kicker">함께 공부하고 싶다면</span>
                            <strong className="club-rail-name">관심사별 해달 소모임</strong>
                        </span>
                    </div>
                    {NEWS.map((news) => (
                        <button key={news.title} className="club-rail-card" style={enter()} onClick={() => modal.open(<NewsDialog news={news} />)}>
                            <span className="club-rail-visual is-news">
                                <PhotoPlaceholder label={news.title} />
                            </span>
                            <span className="club-rail-text">
                                <span className="club-rail-kicker">{news.date} 소식</span>
                                <strong className="club-rail-name">{news.title}</strong>
                            </span>
                        </button>
                    ))}
                    {events.map((event) => (
                        <a key={`${event.year}-${event.month}-${event.day}`} className="club-rail-card" style={enter()} href={calendarHref}>
                            <span className="club-rail-visual is-event">
                                <span className="mono club-rail-tag">SCHEDULE</span>
                                <span className="club-rail-date">{pad(event.month + 1)}.{pad(event.day)}</span>
                                <span className="mono club-rail-time">{event.time}</span>
                            </span>
                            <span className="club-rail-text">
                                <span className="club-rail-kicker">{event.place}에서 만나요</span>
                                <strong className="club-rail-name">{event.title}</strong>
                            </span>
                        </a>
                    ))}
                    {/* Always SCHEDULE_CARDS schedule cards (seven cards in all): spots without an event yet. */}
                    {Array.from({length: SCHEDULE_CARDS - events.length}, (_, index) => (
                        <a key={`tba-${index}`} className="club-rail-card" style={enter()} href={calendarHref}>
                            <span className="club-rail-visual is-event">
                                <span className="mono club-rail-tag">SCHEDULE</span>
                                <span className="club-rail-date">--.--</span>
                                <span className="mono club-rail-time">TBA</span>
                            </span>
                            <span className="club-rail-text">
                                <span className="club-rail-kicker">새 일정이 등록되면 보여드릴게요</span>
                                <strong className="club-rail-name">다음 일정을 준비하고 있어요</strong>
                            </span>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
