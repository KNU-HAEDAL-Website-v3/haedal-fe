export interface HomeLink {
    label: string;
    href?: string;
}

export interface HomeNavigation {
    homeHref: string;
    header: readonly HomeLink[];
    footer: readonly {title: string; links: readonly HomeLink[]}[];
    calendarHref?: string;
    bootcampHref?: string;
}

export const HOME_NAVIGATION: HomeNavigation = {
    homeHref: '#haedal-home',
    header: [
        {label: '동아리 소개', href: '#explore'},
        {label: '주요 활동', href: '#activities'},
        {label: '교육 트랙', href: '#tracks'},
        {label: '연간 일정', href: '#schedule'}
    ],
    footer: [
        {title: '해달 탐험하기', links: [
            {label: '동아리 소개', href: '#explore'},
            {label: '주요 활동', href: '#activities'}
        ]},
        {title: '교육과 소식', links: [
            {label: '교육 트랙', href: '#tracks'},
            {label: '활동 하이라이트', href: '#news-rail'},
            {label: '연간 일정', href: '#schedule'}
        ]},
        {title: '지원', links: []}
    ]
};
