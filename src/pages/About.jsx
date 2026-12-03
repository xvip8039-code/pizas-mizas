import { Award, Clock, Flame, MapPin, Truck } from 'lucide-react';
import { useLanguage } from '../context/AppContext';

const VALUE_ICONS = [Award, Flame, Truck];

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="page-transition">
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">{t.about.eyebrow}</span>
              <h1 className="section-title">{t.about.title}</h1>
              <p className="section-subtitle">{t.about.subtitle}</p>
            </div>
          </div>

          <div className="split-grid">
            <div className="story-image">
              <img
                src="https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=1000&q=85"
                alt="Pizas Mizas wood-fired oven"
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <h2 className="section-title">{t.about.storyTitle}</h2>
              <p style={{ color: 'var(--text-secondary)' }}>{t.about.storyText1}</p>
              <p style={{ color: 'var(--text-secondary)' }}>{t.about.storyText2}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="cards-3-grid">
            {t.about.values.map((val, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <article key={val.title} className="info-card">
                  <div className="info-icon">
                    <Icon size={22} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
                    {val.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{val.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">{t.about.branchesTitle}</h2>
            </div>
          </div>

          <div className="branches-grid">
            {t.about.branches.map((branch) => (
              <article key={branch.name} className="info-card">
                <div className="info-icon">
                  <MapPin size={20} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.45rem' }}>
                  {branch.name}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '0.55rem' }}>
                  {branch.address}
                </p>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.84rem',
                    color: 'var(--accent)',
                    fontWeight: 700,
                  }}
                >
                  <Clock size={14} /> {branch.hours}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
