// Content for the home page.
// Real photos: put the files in features/home/assets/photos/, import them here and set `image` on the entry.
// Until then each slot shows a placeholder (AboutPhoto / ClubPhoto).

// ---------- About ----------
export const ABOUT = {
    title: ['전공과 상관없이,', '코딩에 관심 있다면 누구나'],
    lead: '해달은 경북대학교 IT대학 학술동아리입니다.',
    highlight: 'SW 가치 확산',
    body: '이라는 목표를 가지고 다양한 활동과 행사를 진행하고 있으며, 전공과 상관없이 코딩에 관심이 있는 사람이라면 누구나 함께할 수 있습니다.',
    pillars: ['함께 배우고', '함께 만들고', '함께 어울리고']
};

// One photo per pillar, in the same order.
export const ABOUT_PHOTOS: {label: string; image?: string}[] = [
    {label: '부트캠프 수업 현장'},
    {label: '해커톤 팀 프로젝트'},
    {label: '해달 단체 사진'}
];

// ---------- Activities ----------
export type PhotoSlot = {label: string; color: string; image?: string};

export type ActivityKind = 'study' | 'social' | 'snack' | 'hackathon';

export const ACTIVITY_KINDS: Record<ActivityKind, {label: string; color: string}> = {
    study: {label: '교육', color: '#7C8CFF'},
    social: {label: '친목', color: '#3CC48A'},
    snack: {label: '간식마차', color: '#FFC93C'},
    hackathon: {label: '해커톤', color: '#FF6B6B'}
};

export type Activity = {name: string; code: string; when: string; kind: ActivityKind; description: string; photo: PhotoSlot};

// TODO: check the timings and descriptions with the 운영진.
export const ACTIVITIES: Activity[] = [
    {name: 'Git 교육', code: 'GIT', when: '개강 초', kind: 'study', description: '팀 프로젝트 전에 Git으로 협업하는 법을 함께 익혀요. 브랜치, PR, 코드 리뷰까지.', photo: {label: 'GIT CLASS', color: '#3D7BFF'}},
    {name: '개강총회', code: 'OPENING', when: '3월 · 9월', kind: 'social', description: '새 학기를 여는 첫 모임. 신입 부원과 기존 부원이 처음 인사를 나눠요.', photo: {label: 'OPENING PARTY', color: '#22B07D'}},
    {name: '해크닉', code: 'HACKNIC', when: '5월 · 10월', kind: 'social', description: '날 좋은 날 캠퍼스 밖으로 나가 함께 쉬어 가는 해달의 소풍이에요.', photo: {label: 'HACKNIC', color: '#2BB8D6'}},
    {name: '간식마차', code: 'SNACK CART', when: '시험 기간', kind: 'snack', description: '중간·기말고사 기간마다 공부하는 부원들에게 간식을 나눠 드려요.', photo: {label: 'SNACK CART', color: '#F2A33A'}},
    {name: 'MT', code: 'MT', when: '5월 · 11월', kind: 'social', description: '1박 2일로 함께 떠나 한층 더 가까워지는 시간.', photo: {label: 'MEMBERSHIP TRAINING', color: '#7C5CFF'}},
    {name: '해커톤', code: 'HACKATHON', when: '6월 · 12월', kind: 'hackathon', description: '한 학기 동안 배운 것으로 팀을 꾸려 밤새 서비스를 만들고 발표합니다.', photo: {label: 'HACKATHON', color: '#FF7A1A'}},
    {name: '종강총회', code: 'CLOSING', when: '6월 · 12월', kind: 'social', description: '한 학기를 함께 돌아보고 수고한 서로를 축하하며 마무리해요.', photo: {label: 'CLOSING PARTY', color: '#FF5C7A'}}
];

// ---------- Yearly schedule (March to February) ----------
// TODO: check against this year's 일정.
export type ScheduleMonth = {month: number; events: {name: string; kind: ActivityKind}[]};

export const YEARLY_SCHEDULE: {term: string; months: ScheduleMonth[]}[] = [
    {
        term: '1학기',
        months: [
            {month: 3, events: [{name: '개강총회', kind: 'social'}, {name: 'Git 교육', kind: 'study'}, {name: '부트캠프 시작', kind: 'study'}]},
            {month: 4, events: [{name: '간식마차', kind: 'snack'}]},
            {month: 5, events: [{name: '해크닉', kind: 'social'}, {name: 'MT', kind: 'social'}]},
            {month: 6, events: [{name: '간식마차', kind: 'snack'}, {name: '해커톤', kind: 'hackathon'}, {name: '종강총회', kind: 'social'}]},
            {month: 7, events: [{name: '방학 스터디', kind: 'study'}]},
            {month: 8, events: [{name: '방학 스터디', kind: 'study'}]}
        ]
    },
    {
        term: '2학기',
        months: [
            {month: 9, events: [{name: '개강총회', kind: 'social'}, {name: 'Git 교육', kind: 'study'}, {name: '부트캠프 시작', kind: 'study'}]},
            {month: 10, events: [{name: '간식마차', kind: 'snack'}, {name: '해크닉', kind: 'social'}]},
            {month: 11, events: [{name: 'MT', kind: 'social'}]},
            {month: 12, events: [{name: '간식마차', kind: 'snack'}, {name: '해커톤', kind: 'hackathon'}, {name: '종강총회', kind: 'social'}]},
            {month: 1, events: [{name: '방학 스터디', kind: 'study'}]},
            {month: 2, events: [{name: '신입 부원 모집', kind: 'social'}]}
        ]
    }
];

// ---------- 소모임 (the first card in the news rail) ----------
export type ClubGroup = {name: string; color: string; ink?: string};

export const CLUB_GROUPS: ClubGroup[] = [
    {name: 'DATTO', color: '#C4213B'},
    {name: 'CORE', color: '#0B1E5B'},
    {name: 'SQL', color: '#3A3A3F'},
    {name: 'TEEMO', color: '#E8E8EC', ink: '#111'}
];

// ---------- Recruit ----------
export const RECRUIT = {
    title: ['해달과 함께 성장해갈', '동아리원을 모집합니다!'],
    body: '전공과 상관없이, 코딩에 관심 있는 누구나 환영해요.'
};
