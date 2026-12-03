import { Link } from 'react-router-dom';
import { Camera, Clock, Flame, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useLanguage } from '../context/AppContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo">
              <span className="brand-icon" aria-hidden="true">
                <Flame size={20} />
              </span>
              <span>
                Pizas <span className="brand-accent">Mizas</span>
              </span>
            </Link>
            <p className="section-subtitle" style={{ marginTop: '0.85rem', fontSize: '0.92rem' }}>
              {t.footer.tagline}
            </p>
            <div className="social-row">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="Instagram"
              >
                <Camera size={18} />
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="Telegram"
              >
                <Send size={18} />
              </a>
              <a href="mailto:hello@pizasmizas.uz" className="icon-btn" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer-title">{t.footer.linksTitle}</h3>
            <div className="footer-links">
              <Link to="/">{t.nav.home}</Link>
              <Link to="/menu">{t.nav.menu}</Link>
              <Link to="/favorites">{t.nav.favorites}</Link>
              <Link to="/about">{t.nav.about}</Link>
              <Link to="/contact">{t.nav.contact}</Link>
            </div>
          </div>

          <div>
            <h3 className="footer-title">{t.footer.contactTitle}</h3>
            <div className="footer-links">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Phone size={15} /> +998 71 200 45 45
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <MapPin size={15} /> Amir Temur Ave, 45
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Mail size={15} /> hello@pizasmizas.uz
              </span>
            </div>
          </div>

          <div>
            <h3 className="footer-title">{t.footer.hoursTitle}</h3>
            <div className="footer-links">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Clock size={15} /> {t.contact.hoursText}
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.footer.rights}</span>
          <span>400°C Stone Oven • 72h Dough</span>
        </div>
      </div>
    </footer>
  );
}
