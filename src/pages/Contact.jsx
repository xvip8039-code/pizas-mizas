import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, Clock, MapPin, Phone, Send } from 'lucide-react';
import { useLanguage } from '../context/AppContext';

export default function Contact() {
  const { t } = useLanguage();
  const location = useLocation();
  const initialPizza = location.state?.orderedItem || '';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    pizzaNote: initialPizza,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section page-transition">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">{t.contact.eyebrow}</span>
            <h1 className="section-title">{t.contact.title}</h1>
            <p className="section-subtitle">{t.contact.subtitle}</p>
          </div>
        </div>

        <div className="split-grid">
          <div className="form-card">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2rem 0.5rem' }}>
                <div className="empty-state-icon">
                  <CheckCircle2 size={30} />
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
                  {t.contact.successTitle}
                </h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                  {t.contact.successDesc}
                </p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', phone: '', address: '', pizzaNote: '' });
                  }}
                >
                  {t.contact.formTitle}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '1.25rem' }}>
                  {t.contact.formTitle}
                </h2>

                <div className="form-group">
                  <label className="form-label" htmlFor="name">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="form-control"
                    placeholder={t.contact.namePlaceholder}
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="phone">
                    {t.contact.phoneLabel}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className="form-control"
                    placeholder={t.contact.phonePlaceholder}
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="address">
                    {t.contact.addressLabel}
                  </label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    required
                    className="form-control"
                    placeholder={t.contact.addressPlaceholder}
                    value={formData.address}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="pizzaNote">
                    {t.contact.pizzaLabel}
                  </label>
                  <textarea
                    id="pizzaNote"
                    name="pizzaNote"
                    rows={3}
                    className="form-control"
                    placeholder={t.contact.pizzaPlaceholder}
                    value={formData.pizzaNote}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={17} />
                  {t.contact.submitBtn}
                </button>
              </form>
            )}
          </div>

          <div className="contact-list">
            <article className="info-card">
              <div className="info-icon">
                <MapPin size={20} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.75rem' }}>
                {t.contact.zonesTitle}
              </h3>
              <ul className="zone-list">
                {t.contact.zones.map((zone) => (
                  <li key={zone}>• {zone}</li>
                ))}
              </ul>
            </article>

            <article className="info-card">
              <div className="info-icon">
                <Phone size={20} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
                {t.contact.phoneTitle}
              </h3>
              <p style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--accent)' }}>
                +998 71 200 45 45
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                +998 90 987 65 43
              </p>
            </article>

            <article className="info-card">
              <div className="info-icon">
                <Clock size={20} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
                {t.contact.hoursTitle}
              </h3>
              <p style={{ color: 'var(--text-secondary)' }}>{t.contact.hoursText}</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
