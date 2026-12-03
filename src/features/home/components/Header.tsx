import {useEffect, useRef, useState} from 'react';
import type {HomeNavigation} from '../data/navigation';
import type {Theme} from '../hooks/useHomeTheme';
import {useMembershipDialogs} from '../hooks/useMembershipDialogs';
import {ArrowIcon, HaedalLogo, MoonIcon, SunIcon} from './PixelIcon';
import {SocialLinks} from './SocialLinks';

interface HeaderProps {
    navigation: HomeNavigation;
    activeHref?: string;
    overlay?: boolean;
    theme: Theme;
    toggleTheme: () => void;
}

// overlay: the header floats over the page (it takes no space), so the home hero still
// gets the whole first screen while the nav stays visible.
export function Header({navigation, activeHref, overlay = false, theme, toggleTheme}: HeaderProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);
    const {openApply, openLogin} = useMembershipDialogs(navigation.bootcampHref);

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

    const className = [overlay && 'is-overlay', hidden && !menuOpen && 'is-hidden'].filter(Boolean).join(' ') || undefined;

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
                    const active = link.href === activeHref;
                    return <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className={active ? 'active' : undefined} aria-current={active ? 'page' : undefined}>{link.label}</a>;
                })}
                <SocialLinks className="nav-social" />
            </nav>
            <button
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={theme === 'light' ? '다크 모드로 전환' : '라이트 모드로 전환'}
                title={theme === 'light' ? '다크 모드' : '라이트 모드'}
            >
                {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
            <button className="small" onClick={openLogin}>로그인</button>
            <button className="button mint small" onClick={openApply}>함께하기 <ArrowIcon /></button>
        </header>
    );
}
