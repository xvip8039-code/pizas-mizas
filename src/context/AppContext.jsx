import { createContext, useContext } from 'react';
import { TRANSLATIONS } from '../data/translations';

export const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: TRANSLATIONS.en,
});

export const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
});

export const FavoritesContext = createContext({
  favorites: [],
  toggleFavorite: () => {},
  isFavorite: () => false,
  clearFavorites: () => {},
});

export function useLanguage() {
  return useContext(LanguageContext);
}

export function useTheme() {
  return useContext(ThemeContext);
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
