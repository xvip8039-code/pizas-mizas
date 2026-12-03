import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import PizzaCard from '../components/PizzaCard';
import { PIZZAS } from '../data/pizzas';
import { useFavorites, useLanguage } from '../context/AppContext';

export default function Favorites() {
  const { t } = useLanguage();
  const { favorites, clearFavorites } = useFavorites();

  const savedPizzas = PIZZAS.filter((item) => favorites.includes(item.id));

  return (
    <section className="section page-transition">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">{t.favorites.eyebrow}</span>
            <h1 className="section-title">
              {t.favorites.title}{' '}
              {savedPizzas.length > 0 && (
                <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  ({savedPizzas.length} {t.favorites.countLabel})
                </span>
              )}
            </h1>
            <p className="section-subtitle">{t.favorites.subtitle}</p>
          </div>

          {savedPizzas.length > 0 && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={clearFavorites}>
              <Trash2 size={16} />
              {t.favorites.clearAll}
            </button>
          )}
        </div>

        {savedPizzas.length > 0 ? (
          <div className="pizza-grid">
            {savedPizzas.map((pizza) => (
              <PizzaCard key={pizza.id} pizza={pizza} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Heart size={28} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
              {t.favorites.emptyTitle}
            </h2>
            <p
              style={{
                color: 'var(--text-secondary)',
                maxWidth: '46ch',
                margin: '0 auto 1.5rem',
              }}
            >
              {t.favorites.emptyDesc}
            </p>
            <Link to="/menu" className="btn btn-primary">
              {t.favorites.browseMenu}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
