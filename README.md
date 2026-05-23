# Aurra Shuddhi — Website

Sacred healing website for Anita Shah — aura cleansing, Bach Flower remedies, and Ganga Dubki retreats in Rishikesh.

## Setup

```bash
npm install
npm run dev
```

Visit http://localhost:5173

## Tech Stack
- **React 18** + **React Router v6**
- **Vite** for bundling
- **CSS variables** for theming (no CSS framework)
- Fonts: EB Garamond + Cormorant Garamond via Google Fonts

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with video hero, about preview, services, gallery |
| `/about` | Anita Shah biography and credentials |
| `/services` | Bach Flower, Aura Cleansing, Retreat |
| `/retreat` | Ganga Dubki retreat detail with ritual timeline |
| `/calendar` | Purnima full moon calendar 2025–2026 |
| `/itinerary` | 3-day retreat itinerary with tabbed timeline |
| `/contact` | Contact details, WhatsApp, locations |

## Images

All images are in `public/images/` as `img1.jpg` through `img12.jpg` and `logo.jpg`.

The drone video is at `public/videos/ganga-drone.mp4`.

## Customise

Edit `src/styles/variables.css` to change colours. All design tokens live there.
