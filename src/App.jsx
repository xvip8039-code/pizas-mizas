import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Favorites from './pages/Favorites';
import About from './pages/About';
import Contact from './pages/Contact';
import { TRANSLATIONS } from './data/translations';
import {
  FavoritesContext,
  LanguageContext,
  ThemeContext,
} from './context/AppContext';
import './App.css';

const STORAGE_KEYS = {
  LANG: 'pizas_mizas_lang',
  THEME: 'pizas_mizas_theme',
  FAVORITES: 'pizas_mizas_favorites',
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LANG);
    return saved && TRANSLATIONS[saved] ? saved : 'en';
  });

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LANG, lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
  }, [favorites]);

  const languageValue = useMemo(
    () => ({ lang, setLang, t: TRANSLATIONS[lang] || TRANSLATIONS.en }),
    [lang]
  );

  const themeValue = useMemo(
    () => ({
      theme,
      toggleTheme: () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
    }),
    [theme]
  );

  const favoritesValue = useMemo(
    () => ({
      favorites,
      toggleFavorite: (id) => {
        setFavorites((prev) =>
          prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
      },
      isFavorite: (id) => favorites.includes(id),
      clearFavorites: () => setFavorites([]),
    }),
    [favorites]
  );

  return (
    <LanguageContext.Provider value={languageValue}>
      <ThemeContext.Provider value={themeValue}>
        <FavoritesContext.Provider value={favoritesValue}>
          <BrowserRouter>
            <ScrollToTop />
            <div className="app-shell">
              <Header />
              <main className="main-content">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/menu" element={<Menu />} />
                  <Route path="/favorites" element={<Favorites />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </BrowserRouter>
        </FavoritesContext.Provider>
      </ThemeContext.Provider>
    </LanguageContext.Provider>
  );
}
