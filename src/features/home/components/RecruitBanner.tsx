import friends from '../assets/haedal-friends.png';
import {ArrowIcon} from '../../../shared/components/PixelIcon';
import {SocialLinks} from '../../../shared/components/SocialLinks';
import {RECRUIT} from '../data/homeContent';
import {useMembershipDialogs} from '../../../shared/hooks/useMembershipDialogs';
import {Reveal} from './Reveal';

// Closing banner: the recruiting call, a button to the application guide with the Discord and
// Instagram shortcuts beside it, and the 해·달 friends on the right.
export function RecruitBanner({bootcampHref}: {bootcampHref?: string}) {
    const {openApply} = useMembershipDialogs(bootcampHref);
    return (
        <section className="home-band is-last" aria-labelledby="recruit-title">
            <div className="home-inner">
                <Reveal className="recruit">
                    <div className="recruit-copy">
                        <p className="kicker">RECRUIT</p>
                        <h2 id="recruit-title">{RECRUIT.title[0]}<br />{RECRUIT.title[1]}</h2>
                        <p>{RECRUIT.body}</p>
                        <div className="recruit-actions">
                            <button type="button" className="recruit-button" onClick={openApply}>더 알아보기 <ArrowIcon /></button>
                            <SocialLinks className="recruit-social" />
                        </div>
                    </div>
                    <img className="recruit-friends" src={friends} alt="노트북을 든 해와 달 캐릭터" loading="lazy" decoding="async" />
                </Reveal>
            </div>
        </section>
    );
}
