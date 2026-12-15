import {SITE_NAVIGATION as navigation} from '../data/navigation';
import {useMembershipDialogs} from '../hooks/useMembershipDialogs';
import {ArrowIcon, StarIcon} from './PixelIcon';
import '../styles/Footer.css';

export default function Footer() {
    const {openApply, openFaq} = useMembershipDialogs(navigation.bootcampHref);
    return (
        <footer className="site-footer" data-typewriter-skip="">
            <div className="footer-top">
                <div>
                    <a href={navigation.homeHref} className="brand"><span className="brand-icon"><StarIcon /></span> 해달</a>
                    <p>함께 배우고, 만들고, 성장하는<br />경북대학교 IT대학 학술동아리</p>
                </div>
                {navigation.footer.map(({title, links}, index) => (
                    <div key={title}>
                        <h4>{title}</h4>
                        {links.map(link => (
                            <a key={link.label} href={link.href} target={link.target} rel={link.target ? 'noopener' : undefined}>
                                {link.label}
                            </a>
                        ))}
                        {index === navigation.footer.length - 1 && <>
                            <button onClick={openFaq}>자주 묻는 질문</button>
                            <button onClick={openApply}>지원하기 <ArrowIcon /></button>
                        </>}
                    </div>
                ))}
            </div>
            <div className="footer-bottom"><span>© 2026 HAEDAL</span><span>KNU · IT College Academic Club</span></div>
        </footer>
    );
}
