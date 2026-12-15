import AccountButton from './AccountButton';
import {Button} from './Button';
import {useEffect, useRef, useState} from 'react';
import {useLocation} from 'react-router';
import {SITE_NAVIGATION as navigation} from '../data/navigation';
import {useMembershipDialogs} from '../hooks/useMembershipDialogs';
import {ArrowIcon, HaedalLogo} from './PixelIcon';
import {SocialLinks} from './SocialLinks';
import '../styles/Header.css';

export default function Header() {
    const {pathname} = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);
    const {openApply} = useMembershipDialogs(navigation.bootcampHref);

    // Hides while the page scrolls down and comes back on the way up; always shown at the very top
    // of the page and while the mobile menu is open.
    const [hidden, setHidden] = useState(false);
    useEffect(() => {
        let lastY = window.scrollY;
        let frame = 0;
        function update() {
            frame = 0;
            const y = window.scrollY;
            const delta = y - lastY;
            if (y <= 0) setHidden(false);
            else if (Math.abs(delta) < 6) return; // ignore jitter; keep lastY so slow scrolls add up
            else setHidden(delta > 0);
            lastY = y;
        }
        function onScroll() {
            if (!frame) frame = requestAnimationFrame(update);
        }
        window.addEventListener('scroll', onScroll, {passive: true});
        return () => {
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(frame);
        };
    }, []);

    const className = ['site-header', pathname === '/' && 'is-overlay', hidden && !menuOpen && 'is-hidden'].filter(Boolean).join(' ');

    useEffect(() => {
        if (!menuOpen) return;
        function onKeyDown(event: KeyboardEvent) {
            if (event.key !== 'Escape') return;
            setMenuOpen(false);
            menuButton.current?.focus();
        }
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [menuOpen]);

    return (
        <header className={className}>
            <a className="brand" href={navigation.homeHref} onClick={() => setMenuOpen(false)}><HaedalLogo className="brand-logo" /> 해달<span className="brand-en">HAEDAL</span></a>
            <button
                ref={menuButton}
                className="menu"
                aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
                aria-controls="main-nav"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(open => !open)}
            >
                <span className="menu-lines" aria-hidden="true" />
            </button>
            <nav id="main-nav" aria-label="주 메뉴" className={menuOpen ? 'open' : undefined}>
                {navigation.header.map(link => {
                    if (!link.href) return <a key={link.label}>{link.label}</a>;
                    const active = link.href === pathname;
                    return <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className={active ? 'active' : undefined} aria-current={active ? 'page' : undefined}>{link.label}</a>;
                })}
                <SocialLinks className="nav-social" />
                <Button className="mint mobile-apply" onClick={() => { setMenuOpen(false); openApply(); }}>함께하기 <ArrowIcon /></Button>
            </nav>
            <AccountButton />
            <Button className="mint small" onClick={openApply}>함께하기 <ArrowIcon /></Button>
        </header>
    );
}
