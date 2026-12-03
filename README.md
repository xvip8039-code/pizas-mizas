# Pizas Mizas

A modern, responsive, multi-language React (Vite) web application for the **Pizas Mizas** artisan pizzeria brand.

## Features
- **5 Dedicated Pages**: Home (`/`), Menu (`/menu`), Favorites (`/favorites`), About Us (`/about`), and Contact & Order (`/contact`).
- **4-Language Support**: Dynamic switching between **UZ**, **RU**, **ENG**, and **IT**, persisted in `localStorage`.
- **Light & Dark Theme**: Smooth theme switching via `data-theme="dark"` on `document.documentElement`, persisted in `localStorage`.
- **Favorites (`Izbranniy`)**: Live counter badge in the header and persistent saved items across pages.
- **Interactive Menu**: Real-time search bar and category filters (`Classic`, `Spicy`, `Meat Lovers`, `Vegetarian`, `Combos`, `Drinks`).
- **Vercel Ready**: Includes `vercel.json` SPA rewrite configuration.

## Tech Stack
- React 19 + Vite
- React Router DOM
- Lucide React Icons
- Custom CSS Variables & 3D Card Animations

## Getting Started

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
