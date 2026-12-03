import type {DayParts} from '../lib/date';
import type {ClubEvent} from '../types/event';

// Demo schedule for October 2026.
export const EVENTS: ClubEvent[] = [
    {year: 2026, month: 9, day: 6, title: '정기 스터디', time: '19:00 – 21:00', place: '공학관 301호'},
    {year: 2026, month: 9, day: 9, title: '부트캠프', time: '14:00 – 18:00', place: 'IT대학 실습실'},
    {year: 2026, month: 9, day: 12, title: '해달 팀 회의', time: '14:00 – 16:00', place: '공학관 201호'},
    {year: 2026, month: 9, day: 15, title: '세미나', time: '19:00 – 21:00', place: '학생회관 세미나실'},
    {year: 2026, month: 9, day: 22, title: '프로젝트 발표', time: '18:00 – 21:00', place: '공학관 302호'},
    {year: 2026, month: 9, day: 29, title: '웹 개발 스터디', time: '19:00 – 21:00', place: '공학관 301호'},
    {year: 2026, month: 9, day: 30, title: '팀 프로젝트 회의', time: '19:00 – 21:00', place: '공학관 302호'}
];

export function getUpcomingEvents(today: DayParts, limit: number): ClubEvent[] {
    const start = new Date(today.year, today.month, today.day);
    return EVENTS.filter(event => new Date(event.year, event.month, event.day) >= start).slice(0, limit);
}
