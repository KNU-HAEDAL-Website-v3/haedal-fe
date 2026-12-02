import { Link } from 'react-router'
import './Header.css'

export default function Header() {
    return (
        <header>
            <nav className="header-nav">
                <Link to="/">해달</Link>
                <Link to="/secretboard">옹달샘</Link>
                <Link to="/calendar">일정</Link>
                <Link to="/contribution">기여</Link>
                {/* 대여서비스는 아직 구현 및 연결안함 */}
                <Link to="/rendal">Rendal</Link>
                <a href="https://ondal.knu-haedal-dev.com/" target="_blank" rel="noopener">Ondal</a>
                <button type="button">로그인</button>
                <button type="button">지원하기</button>
            </nav>
        </header>
    )
}