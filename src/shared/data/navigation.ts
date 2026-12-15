export interface NavigationLink {
    label: string;
    href?: string;
    target?: '_blank';
}

export interface SiteNavigation {
    homeHref: string;
    header: readonly NavigationLink[];
    footer: readonly {title: string; links: readonly NavigationLink[]}[];
    calendarHref?: string;
    bootcampHref?: string;
}

const SITE_LINKS = [
    {label: '옹달샘', href: '/secretboard'},
    {label: '일정', href: '/schedule'},
    {label: '기여', href: '/contribution'}
] as const;

export const SITE_NAVIGATION: SiteNavigation = {
    homeHref: '/',
    calendarHref: '/schedule',
    header: SITE_LINKS,
    footer: [
        {title: '해달 탐험하기', links: [
            {label: '동아리 소개', href: '/#explore'},
            {label: '주요 활동', href: '/#activities'},
            {label: '교육 트랙', href: '/#tracks'},
            {label: '활동 하이라이트', href: '/#news-rail'},
            {label: '연간 일정', href: '/#schedule'}
        ]},
        {title: '서비스', links: [
            ...SITE_LINKS,
            {label: 'Rendal', href: '/rendal'},
            {label: 'Ondal', href: 'https://ondal.knu-haedal-dev.com/', target: '_blank'}
        ]},
        {title: '지원', links: []}
    ]
};
