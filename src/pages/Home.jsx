import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Quote, Sparkles, Star } from 'lucide-react';
import PizzaCard from '../components/PizzaCard';
import { PIZZAS } from '../data/pizzas';
import { useLanguage } from '../context/AppContext';

export default function Home() {
  const { t } = useLanguage();

  const popularPizzas = PIZZAS.filter((item) => item.popular);
  const comboDeals = PIZZAS.filter((item) => item.category === 'combos');

  return (
    <div className="page-transition">
      <section className="hero-section">
        <div className="hero-glow" aria-hidden="true" />
        <div className="container hero-grid">
          <div>
            <span className="hero-badge">
              <Flame size={16} />
              {t.hero.badge}
            </span>
            <h1 className="hero-title">{t.hero.title}</h1>
            <p className="hero-subtitle">{t.hero.subtitle}</p>

            <div className="hero-cta">
              <Link to="/contact" className="btn btn-primary">
                {t.hero.ctaPrimary}
                <ArrowRight size={18} />
              </Link>
              <Link to="/menu" className="btn btn-secondary">
                {t.hero.ctaSecondary}
              </Link>
            </div>

            <div className="hero-stats">
              <div>
                <div className="stat-value">{t.hero.statDelivery}</div>
                <div className="stat-label">{t.hero.statDeliveryLabel}</div>
              </div>
              <div>
                <div className="stat-value">{t.hero.statRating}</div>
                <div className="stat-label">{t.hero.statRatingLabel}</div>
              </div>
              <div>
                <div className="stat-value">{t.hero.statBranches}</div>
                <div className="stat-label">{t.hero.statBranchesLabel}</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-card">
              <img
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1100&q=85"
                alt="Pizas Mizas signature stone-baked pizza"
              />
              <div className="hero-floating-pill">
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>Margherita &amp; Diavola</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    72h Slow-Fermented Dough
                  </div>
                </div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontWeight: 800,
                    color: 'var(--accent-gold)',
                  }}
                >
                  <Star size={16} fill="currentColor" /> 4.9
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="ticker-strip" aria-hidden="true">
        <div className="ticker-track">
          {[
            '400°C Stone Oven',
            '72h Fermented Dough',
            'San Marzano Tomatoes',
            '30 Min Express Delivery',
            '100% Halal Ingredients',
            'Fresh Fior di Latte',
            '400°C Stone Oven',
            '72h Fermented Dough',
            'San Marzano Tomatoes',
            '30 Min Express Delivery',
            '100% Halal Ingredients',
            'Fresh Fior di Latte',
          ].map((label, index) => (
            <span key={`${label}-${index}`} className="ticker-item">
              <span className="ticker-dot" />
              {label}
            </span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">{t.home.popularEyebrow}</span>
              <h2 className="section-title">{t.home.popularTitle}</h2>
              <p className="section-subtitle">{t.home.popularSubtitle}</p>
            </div>
            <Link to="/menu" className="btn btn-secondary btn-sm">
              {t.home.viewFullMenu}
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="pizza-grid">
            {popularPizzas.map((pizza) => (
              <PizzaCard key={pizza.id} pizza={pizza} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">{t.home.combosEyebrow}</span>
              <h2 className="section-title">{t.home.combosTitle}</h2>
              <p className="section-subtitle">{t.home.combosSubtitle}</p>
            </div>
            <Sparkles size={26} style={{ color: 'var(--accent)' }} />
          </div>

          <div className="pizza-grid">
            {comboDeals.map((combo) => (
              <PizzaCard key={combo.id} pizza={combo} />
            ))}
          </div>
        </div>
      </section>

      <div className="ticker-strip" aria-hidden="true">
        <div className="ticker-track">
          {[
            '400°C Stone Oven',
            '72h Fermented Dough',
            'San Marzano Tomatoes',
            '30 Min Express Delivery',
            '100% Halal Ingredients',
            'Fresh Fior di Latte',
            '400°C Stone Oven',
            '72h Fermented Dough',
            'San Marzano Tomatoes',
            '30 Min Express Delivery',
            '100% Halal Ingredients',
            'Fresh Fior di Latte',
          ].map((label, index) => (
            <span key={`${label}-${index}`} className="ticker-item">
              <span className="ticker-dot" />
              {label}
            </span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">{t.home.reviewsEyebrow}</span>
              <h2 className="section-title">{t.home.reviewsTitle}</h2>
            </div>
          </div>

          <div className="cards-3-grid">
            {t.home.reviews.map((review) => (
              <article key={review.name} className="info-card">
                <div className="info-icon">
                  <Quote size={20} />
                </div>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.2rem' }}>
                  “{review.text}”
                </p>
                <div style={{ fontWeight: 800 }}>{review.name}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{review.role}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
