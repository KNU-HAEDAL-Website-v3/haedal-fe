export const categories = {
    track: '트랙', camp: '부트캠프', club: '동아리 행사', school: '학교 일정', social: '자율 모임',
};

export type Category = keyof typeof categories;

export interface ScheduleEvent {
    id: string;
    editable: boolean;
    title: string;
    category: Category;
    date: string;
    through?: string;
    start?: string;
    end?: string;
    description?: string;
    author?: string;
}

export type EventDraft = Omit<ScheduleEvent, 'id' | 'editable' | 'author'>;

export const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

export function dateKey(day: Date) {
    return [day.getFullYear(), day.getMonth() + 1, day.getDate()].map(n => String(n).padStart(2, '0')).join('-');
}

export function weekOf(day: Date) {
    return Array.from({length: 7}, (_, i) =>
        new Date(day.getFullYear(), day.getMonth(), day.getDate() - day.getDay() + i));
}

export function eventsOn(day: Date, entries: ScheduleEvent[]) {
    const key = dateKey(day);
    return entries.filter(event => event.date <= key && key <= (event.through ?? event.date))
        .sort((a, b) => (a.start ?? '').localeCompare(b.start ?? ''));
}

export function shortDate(day: Date) {
    return `${day.getMonth() + 1}.${day.getDate()}`;
}
