import type {Track} from '../types/track';

// Cover photos: import them here and set `image` (and `imagePosition` if needed); until then each
// card shows the shared photo placeholder.
export const TRACKS: Track[] = [
    {name: 'Python', tagline: '가장 쉽게 시작하는 프로그래밍', days: 'TUE, THU', color: '#5B9BF2'},
    {name: 'C', tagline: '처음 만나는 코드의 세계', days: 'MON, WED', color: '#F2C94C'},
    {name: 'Web', tagline: '아이디어를 눈앞의 화면으로', days: 'TUE, THU', color: '#F28B50'},
    {name: 'Vibe Coding', tagline: 'AI와 함께 만드는 나만의 서비스', days: 'MON, WED', color: '#8EA6D8'},
    {name: 'Algorithm', tagline: '문제를 푸는 생각의 힘', days: 'TUE, THU', color: '#6FD3F2'},
    {name: 'Spring', tagline: '서비스를 움직이는 백엔드', days: 'MON, WED', color: '#6DDB8B'},
    {name: 'Flutter', tagline: '한 번에 만드는 모바일 앱', days: 'TUE, THU', color: '#5EC4F5'}
];
