import {useEffect, useState} from 'react';
import {useModal} from '../../../shared/hooks/useModal';
import {apiBase, useAuth} from '../../../shared/auth';
import {EventDialog} from '../components/EventDialog';
import {MonthView} from '../components/MonthView';
import {categories, dateKey, type EventDraft, eventsOn, shortDate, weekdays, weekOf, type Category, type ScheduleEvent} from '../data/events';
import '../styles/schedule.css';

const endpoint = apiBase + '/schedules';

export default function SchedulePage() {
    const member = useAuth();
    if (member === undefined) return null;
    if (member?.status !== 'ACTIVE') return <p>일정은 승인된 회원으로 로그인하면 볼 수 있어요.</p>;
    return <Calendar key={member.id}/>;
}

function Calendar() {
    const [selected, select] = useState(() => new Date());
    const {open} = useModal();
    const [allEvents, setAllEvents] = useState<ScheduleEvent[]>([]);
    const [revision, refresh] = useState(0);
    const [failed, setFailed] = useState(false);
    const year = selected.getFullYear();
    const month = selected.getMonth();
    const [hidden, setHidden] = useState<Category[]>([]);
    const visible = allEvents.filter(event => !hidden.includes(event.category));
    const entries = eventsOn(selected, visible);

    useEffect(() => {
        const request = new AbortController();
        const first = weekOf(new Date(year, month, 1))[0];
        const from = dateKey(first);
        const to = dateKey(new Date(first.getFullYear(), first.getMonth(), first.getDate() + 41));
        fetch(endpoint + '?' + new URLSearchParams({from, to}), {
            credentials: 'include', signal: request.signal,
        }).then(response => {
            if (!response.ok) throw new Error();
            return response.json();
        }).then(events => {
            if (!request.signal.aborted) {
                setAllEvents(events);
                setFailed(false);
            }
        }).catch(() => {
            if (!request.signal.aborted) setFailed(true);
        });
        return () => request.abort();
    }, [year, month, revision]);

    function toggle(kinds: Category[]) {
        setHidden(previous => {
            const others = previous.filter(kind => !kinds.includes(kind));
            return kinds.some(kind => !previous.includes(kind)) ? [...others, ...kinds] : others;
        });
    }

    function edit(event?: ScheduleEvent) {
        async function commit(next: EventDraft | null) {
            const response = await fetch(endpoint + (event ? '/' + event.id : ''), {
                credentials: 'include',
                method: next ? (event ? 'PUT' : 'POST') : 'DELETE',
                headers: {'Content-Type': 'application/json'},
                body: next ? JSON.stringify(next) : undefined,
            });
            if (!response.ok) throw new Error();
            if (next) select(new Date(next.date + 'T00:00:00'));
            refresh(value => value + 1);
        }
        open(<EventDialog day={dateKey(selected)} event={event} onCommit={commit}/>);
    }

    const week = weekOf(selected);
    const weeklyEntries = week.map(day => eventsOn(day, visible));
    const weekCount = new Set(weeklyEntries.flat()).size;

    return <div className="schedule-page">
        <MonthView entries={visible} hidden={hidden} onToggle={toggle} selected={selected} onSelect={select}/>
        <aside className="schedule-agenda" aria-label="일정 상세">
            <section className="agenda-panel">
                <div className="agenda-heading">
                    <button className="agenda-add" onClick={() => edit()}>+ 일정 추가</button>
                    <h2>{selected.getMonth() + 1}월 {selected.getDate()}일 {weekdays[selected.getDay()]}요일</h2>
                    <p>일정 {entries.length}개</p>
                </div>
                <div className="agenda-list" key={dateKey(selected)}>
                    {failed && <p role="alert">일정을 불러오지 못했어요. <button onClick={() => refresh(value => value + 1)}>다시 시도</button></p>}
                    {!failed && entries.length === 0 && <p className="agenda-empty">표시할 일정이 없어요.</p>}
                    {entries.map(event => <article key={event.id} className="agenda-event" data-kind={event.category}>
                        <div className="event-time">{event.start ?? '종일'}<small>{event.end}</small></div>
                        <div><small>{categories[event.category]}</small><h3>{event.title}</h3>
                            {event.description && <p>{event.description}</p>}
                            {event.author && <small>{event.author} 작성</small>}
                        </div>
                        {event.editable && <button className="agenda-edit" aria-label={event.title + ' 편집'} onClick={() => edit(event)}>편집</button>}
                    </article>)}
                </div>
            </section>
            <section className="agenda-panel">
                <div className="agenda-heading">
                    <h2>이번 주 일정</h2><p>{shortDate(week[0])} – {shortDate(week[6])} · 모두 {weekCount}개</p>
                </div>
                <div className="agenda-week">
                    {week.map((day, i) => {
                        const active = i === selected.getDay();
                        return <div key={dateKey(day)}>
                            <button onClick={() => select(day)} aria-pressed={active}
                                aria-label={`${shortDate(day)} ${weekdays[i]}요일 일정 ${weeklyEntries[i].length}개`}>
                                <b>{weekdays[i]}</b><span>{shortDate(day)}</span>
                                <span className="week-dots">{weeklyEntries[i].map(event =>
                                    <i className="event-dot" key={event.id} data-kind={event.category}/>)}</span>
                            </button>
                            {active && weeklyEntries[i].map(event => <div className="week-entry" key={event.id}>
                                <i className="event-dot" data-kind={event.category}/>
                                <small>{event.start ?? '종일'}{event.end && '–' + event.end}</small><span>{event.title}</span>
                            </div>)}
                        </div>;
                    })}
                </div>
            </section>
        </aside>
    </div>;
}
