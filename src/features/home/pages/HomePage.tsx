import {About} from '../components/About.tsx';
import {Activities} from '../components/Activities.tsx';
import {ClubRail} from '../components/ClubRail.tsx';
import {Hero} from '../components/Hero.tsx';
import {RecruitBanner} from '../components/RecruitBanner.tsx';
import {TrackGrid} from '../components/TrackGrid.tsx';
import {YearlySchedule} from '../components/YearlySchedule.tsx';
import {HOME_NAVIGATION, type HomeNavigation} from '../data/navigation.ts';

import '../styles/sections.css';
import '../styles/hero.css';
import '../styles/theme-light.css';

interface HomePageProps {
    navigation?: HomeNavigation;
}

export function HomeContent({navigation = HOME_NAVIGATION}: HomePageProps) {
    return (
        <>
            <Hero />
            <div className="night-sheet" data-typewriter-skip="">
                <About />
                <Activities />
                <TrackGrid bootcampHref={navigation.bootcampHref} />
                <YearlySchedule calendarHref={navigation.calendarHref} />
                <ClubRail calendarHref={navigation.calendarHref ?? '#schedule'} />
                <RecruitBanner bootcampHref={navigation.bootcampHref} />
            </div>
        </>
    );
}

export function HomePage({navigation = HOME_NAVIGATION}: HomePageProps = {}) {
    return <HomeContent navigation={navigation} />;
}

export default HomePage;
