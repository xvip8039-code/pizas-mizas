import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Flame, Heart, Menu, Moon, Sun, X } from 'lucide-react';
import { LANGUAGES } from '../data/translations';
import { useFavorites, useLanguage, useTheme } from '../context/AppContext';

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { favorites } = useFavorites();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/menu', label: t.nav.menu },
    { to: '/favorites', label: t.nav.favorites, badge: favorites.length },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-logo" onClick={closeMobile}>
          <span className="brand-icon" aria-hidden="true">
            <Flame size={22} />
          </span>
          <span>
            Pizas <span className="brand-accent">Mizas</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              <span>{item.label}</span>
              {typeof item.badge === 'number' && item.badge > 0 && (
                <span className="fav-badge" aria-label={`${item.badge} favorites`}>
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang-switcher" role="group" aria-label="Language switcher">
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                className={`lang-btn${lang === item.code ? ' active' : ''}`}
                onClick={() => setLang(item.code)}
                title={item.name}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.header.themeLight : t.header.themeDark}
            title={theme === 'dark' ? t.header.themeLight : t.header.themeDark}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <Link to="/favorites" className="icon-btn" aria-label={t.nav.favorites}>
            <Heart size={18} />
          </Link>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={closeMobile}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              <span>{item.label}</span>
              {typeof item.badge === 'number' && item.badge > 0 && (
                <span className="fav-badge">{item.badge}</span>
              )}
            </NavLink>
          ))}

          <div className="mobile-lang-row">
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                className={`lang-btn${lang === item.code ? ' active' : ''}`}
                onClick={() => {
                  setLang(item.code);
                  closeMobile();
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
