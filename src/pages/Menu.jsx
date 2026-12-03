import { useMemo, useState } from 'react';
import { ArrowUpDown, Search, UtensilsCrossed } from 'lucide-react';
import PizzaCard from '../components/PizzaCard';
import { PIZZAS } from '../data/pizzas';
import { useLanguage } from '../context/AppContext';

const CATEGORY_KEYS = ['all', 'classic', 'spicy', 'meat', 'vegetarian', 'combos', 'drinks'];

export default function Menu() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const categoryCounts = useMemo(() => {
    const counts = { all: PIZZAS.length };
    for (const item of PIZZAS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PIZZAS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      const name = (item.name[lang] || item.name.en).toLowerCase();
      const desc = (item.description[lang] || item.description.en).toLowerCase();
      return name.includes(query) || desc.includes(query);
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.basePrice - b.basePrice);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.basePrice - a.basePrice);
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy, lang]);

  return (
    <section className="section page-transition">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">{t.menu.eyebrow}</span>
            <h1 className="section-title">
              {t.menu.title}{' '}
              <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                ({filteredItems.length} {t.menu.showingCount})
              </span>
            </h1>
            <p className="section-subtitle">{t.menu.subtitle}</p>
          </div>
        </div>

        <div className="menu-toolbar">
          <div className="menu-top-controls">
            <div className="search-box">
              <Search size={18} className="search-icon" />
              <input
                type="search"
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.menu.searchPlaceholder}
                aria-label={t.menu.searchPlaceholder}
              />
            </div>

            <div className="sort-box">
              <ArrowUpDown size={16} style={{ color: 'var(--text-muted)' }} />
              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label={t.menu.sortLabel}
              >
                <option value="featured">{t.menu.sortFeatured}</option>
                <option value="price-asc">{t.menu.sortPriceAsc}</option>
                <option value="price-desc">{t.menu.sortPriceDesc}</option>
                <option value="rating">{t.menu.sortRating}</option>
              </select>
            </div>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Menu categories">
            {CATEGORY_KEYS.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeCategory === key}
                className={`filter-pill${activeCategory === key ? ' active' : ''}`}
                onClick={() => setActiveCategory(key)}
              >
                {t.menu.categories[key]}
                <span className="pill-count">{categoryCounts[key] || 0}</span>
              </button>
            ))}
          </div>
        </div>

        {filteredItems.length > 0 ? (
          <div className="pizza-grid">
            {filteredItems.map((pizza) => (
              <PizzaCard key={pizza.id} pizza={pizza} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <UtensilsCrossed size={28} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
              {t.menu.emptyTitle}
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              {t.menu.emptyDesc}
            </p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                setSortBy('featured');
              }}
            >
              {t.menu.resetFilters}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
