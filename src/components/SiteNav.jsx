import { Link, NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/cones', label: 'Cones', end: false },
];

export default function SiteNav() {
  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link to="/" className="wordmark">
          Glazewright
          <span className="wordmark__sub">Cone Chart</span>
        </Link>
        <nav className="site-nav" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? 'site-nav__link is-active' : 'site-nav__link')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
