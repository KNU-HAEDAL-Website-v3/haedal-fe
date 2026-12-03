import {useEffect, useLayoutEffect, useRef, type MouseEvent} from 'react';
import {About} from '../components/About';
import {Activities} from '../components/Activities';
import {ClubRail} from '../components/ClubRail';
import {Footer} from '../components/Footer';
import {Header} from '../components/Header';
import {Hero} from '../components/Hero';
import {ModalProvider} from '../components/Modal';
import {RecruitBanner} from '../components/RecruitBanner';
import {StarField} from '../components/StarField';
import {TrackGrid} from '../components/TrackGrid';
import {YearlySchedule} from '../components/YearlySchedule';
import {HOME_NAVIGATION, type HomeNavigation} from '../data/navigation';
import {useHomeTheme} from '../hooks/useHomeTheme';
import {startTypewriterIntro} from '../lib/typewriter';
import '../styles/fonts.css';
import '../styles/base.css';
import '../styles/sections.css';
import '../styles/hero.css';
import '../styles/theme-light.css';

export function HomePage({navigation = HOME_NAVIGATION}: {navigation?: HomeNavigation} = {}) {
    const page = useRef<HTMLDivElement>(null);
    const [theme, toggleTheme] = useHomeTheme();

    useLayoutEffect(() => {
        if (page.current) return startTypewriterIntro(page.current);
    }, []);

    useEffect(() => {
        const root = page.current;
        if (!root) return;
        let idle = 0;
        function onScroll() {
            root?.classList.add('is-scrolling');
            window.clearTimeout(idle);
            idle = window.setTimeout(() => root?.classList.remove('is-scrolling'), 150);
        }
        window.addEventListener('scroll', onScroll, {passive: true});
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.clearTimeout(idle);
            root.classList.remove('is-scrolling');
        };
    }, []);

    function handleAnchor(event: MouseEvent<HTMLDivElement>) {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        if (!(event.target instanceof Element)) return;
        const hash = event.target.closest('a[href^="#"]')?.getAttribute('href');
        if (!hash || (navigation !== HOME_NAVIGATION && hash !== '#haedal-home-content')) return;
        const target = event.currentTarget.querySelector<HTMLElement>(`#${CSS.escape(hash.slice(1))}`);
        const section = target ?? (hash === '#haedal-home' ? event.currentTarget : null);
        if (!section) return;
        event.preventDefault();
        if (hash === '#haedal-home-content') section.focus({preventScroll: true});
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        section.scrollIntoView({behavior: reducedMotion ? 'instant' : 'smooth'});
    }

    return (
        <div id="haedal-home" ref={page} className="haedal-home" data-haedal-theme={theme} onClick={handleAnchor}>
            <ModalProvider>
                <a className="skip-link" href="#haedal-home-content">본문으로 바로가기</a>
                <StarField />

                <main id="haedal-home-content" tabIndex={-1}>
                    <Hero />
                    <div className="night-sheet" data-typewriter-skip="">
                        <About />
                        <Activities />
                        <TrackGrid bootcampHref={navigation.bootcampHref} />
                        <YearlySchedule calendarHref={navigation.calendarHref} />
                        <ClubRail calendarHref={navigation.calendarHref ?? '#schedule'} />
                        <RecruitBanner bootcampHref={navigation.bootcampHref} />
                    </div>
                </main>

            </ModalProvider>
        </div>
    );
}

export default HomePage;
