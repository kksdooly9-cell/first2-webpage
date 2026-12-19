import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function NavItem({ to, children }) {
  const { pathname } = useLocation();
  return <NavLink to={to} end={to === '/' || (to === '/items' && pathname === '/items/new')} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{children}</NavLink>;
}
export default function Layout() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  return <div className="app">
    <header className="header">
      <div className="header-inner">
        <Link className="brand" to="/"><span className="brand-mark" aria-hidden="true">▤</span><span>하루공부<small>STUDY LOG</small></span></Link>
        <nav aria-label="주 메뉴">
          <NavItem to="/">홈</NavItem><NavItem to="/items">기록 목록</NavItem><NavItem to="/items/new">새 기록</NavItem><NavItem to="/guide">사용 안내</NavItem>
        </nav>
        <NavLink className="account-link" to={user ? '/profile' : '/login'}>{user ? '내 계정' : '로그인'}</NavLink>
      </div>
    </header>
    <main className="container" id="main">
      <div className="route-content" key={pathname}><Outlet /></div>
    </main>
    <footer className="footer"><span>하루공부 · 강관식</span><span>React 선택미션 2</span></footer>
  </div>;
}
