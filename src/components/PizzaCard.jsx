import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Heart, ShoppingBag, Star } from 'lucide-react';
import { useFavorites, useLanguage } from '../context/AppContext';

export default function PizzaCard({ pizza }) {
  const { lang, t } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();
  const navigate = useNavigate();

  const sizes = pizza.sizes || ['25cm', '30cm', '35cm'];
  const [selectedSize, setSelectedSize] = useState(sizes[1] || sizes[0]);

  const liked = isFavorite(pizza.id);
  const upcharge = pizza.sizeUpcharge?.[selectedSize] || 0;
  const finalPrice = (pizza.basePrice + upcharge).toFixed(2);
  const title = pizza.name[lang] || pizza.name.en;
  const description = pizza.description[lang] || pizza.description.en;
  const badgeText = pizza.badge ? pizza.badge[lang] || pizza.badge.en : null;

  const handleOrder = () => {
    navigate('/contact', {
      state: {
        orderedItem: `${title} (${selectedSize}) — $${finalPrice}`,
      },
    });
  };

  return (
    <article className="pizza-card">
      <div className="pizza-card-media">
        <img src={pizza.image} alt={title} loading="lazy" />
        {badgeText && <span className="pizza-badge">{badgeText}</span>}
        <button
          type="button"
          className={`fav-toggle-btn${liked ? ' is-active' : ''}`}
          onClick={() => toggleFavorite(pizza.id)}
          aria-label={liked ? t.card.removeFav : t.card.addFav}
          title={liked ? t.card.removeFav : t.card.addFav}
        >
          <Heart size={18} fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="pizza-card-body">
        <div className="pizza-meta">
          <span className="pizza-rating">
            <Star size={14} fill="currentColor" />
            {pizza.rating.toFixed(1)}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}>
            <Clock size={14} />
            {pizza.prepTime} {t.card.minutes}
          </span>
        </div>

        <h3 className="pizza-title">{title}</h3>
        <p className="pizza-desc">{description}</p>

        <div className="size-selector" role="group" aria-label={t.card.size}>
          {sizes.map((size) => (
            <button
              key={size}
              type="button"
              className={`size-pill${selectedSize === size ? ' active' : ''}`}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </div>

        <div className="pizza-card-footer">
          <span className="pizza-price">${finalPrice}</span>
          <button type="button" className="btn btn-primary btn-sm" onClick={handleOrder}>
            <ShoppingBag size={16} />
            {t.card.order}
          </button>
        </div>
      </div>
    </article>
  );
}
