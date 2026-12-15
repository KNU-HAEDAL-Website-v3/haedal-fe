import {categories, dateKey, eventsOn, weekdays, weekOf, type Category, type ScheduleEvent} from '../data/events';

interface Props {
    entries: ScheduleEvent[];
    selected: Date;
    onSelect: (day: Date) => void;
}

function WeekRow({days, selected, onSelect, today, entries}: Props & {days: Date[]; today: string}) {
    const dailyEvents = days.map(day => eventsOn(day, entries));
    const visibleEvents = [...new Set(dailyEvents.flat())];
    const occupied = [Array<boolean>(7).fill(false), Array<boolean>(7).fill(false)];
    const bars = visibleEvents.map(event => {
        const start = dailyEvents.findIndex(list => list.includes(event));
        const span = dailyEvents.filter(list => list.includes(event)).length;
        const lane = occupied.findIndex(row => row.slice(start, start + span).every(used => !used));
        if (lane < 0) return null;
        occupied[lane].fill(true, start, start + span);
        return <span key={event.id} className="month-bar" data-kind={event.category}
            style={{gridColumn: `${start + 1} / span ${span}`, gridRow: lane + 1}}>
            {event.start && <b>{event.start} </b>}{event.title}
        </span>;
    });

    return <div className="month-week">
        {days.map((day, i) => {
            const key = dateKey(day);
            const entries = dailyEvents[i];
            const hidden = entries.length - occupied.filter(row => row[i]).length;
            return <button key={key} className="month-day" onClick={() => onSelect(day)}
                data-outside={day.getMonth() !== selected.getMonth()} aria-pressed={key === dateKey(selected)}
                aria-label={`${key} ${weekdays[i]}요일, 일정 ${entries.length}개`} aria-current={key === today ? 'date' : undefined}>
                <span className="day-number">{day.getDate()}</span>
                <span className="month-dots" aria-hidden="true">{entries.slice(0, 4).map(event =>
                    <i className="event-dot" data-kind={event.category} key={event.id}/>)}</span>
                {hidden > 0 && <small>+{hidden}</small>}
            </button>;
        })}
        <div className="month-bars" aria-hidden="true">{bars}</div>
    </div>;
}

interface MonthProps extends Props {
    hidden: Category[];
    onToggle: (kinds: Category[]) => void;
}

export function MonthView({selected, onSelect, entries, hidden, onToggle}: MonthProps) {
    const year = selected.getFullYear();
    const month = selected.getMonth();
    const first = new Date(year, month, 1);
    const count = Math.ceil((first.getDay() + new Date(year, month + 1, 0).getDate()) / 7);
    const today = dateKey(new Date());

    function moveMonth(step: number) {
        const last = new Date(year, month + step + 1, 0).getDate();
        onSelect(new Date(year, month + step, Math.min(selected.getDate(), last)));
    }

    function legend(label: string, kinds: Category[]) {
        const visibleCount = kinds.filter(kind => !hidden.includes(kind)).length;
        return <div role="group" aria-label={label}>
            <button className="key-group" aria-pressed={visibleCount === kinds.length || (visibleCount > 0 && 'mixed')}
                onClick={() => onToggle(kinds)}>{label}</button>
            {kinds.map(kind => <button key={kind} aria-pressed={!hidden.includes(kind)} onClick={() => onToggle([kind])}>
                <i className="event-dot" data-kind={kind}/>{categories[kind]}
            </button>)}
        </div>;
    }

    return <section className="schedule-month-view" aria-label="월간 일정">
        <div className="month-toolbar">
            <button aria-label="이전 달" onClick={() => moveMonth(-1)}><i className="month-arrow previous"/></button>
            <button aria-label="다음 달" onClick={() => moveMonth(1)}><i className="month-arrow"/></button>
            <h1>{year}년 {month + 1}월</h1>
            <button className="go-today" onClick={() => onSelect(new Date())}>오늘</button>
        </div>
        <div className="month-key">
            {legend('공식', ['track', 'camp', 'club', 'school'])}
            {legend('비공식', ['social'])}
        </div>
        <div className="month-weekdays">{weekdays.map(day => <span key={day}>{day}</span>)}</div>
        {Array.from({length: count}, (_, week) =>
            <WeekRow entries={entries} key={week} days={weekOf(new Date(year, month, 1 + week * 7))} selected={selected} today={today} onSelect={onSelect}/>)}
    </section>;
}
