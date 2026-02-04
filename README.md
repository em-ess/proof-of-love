# proof-of-love

A lightweight personal PWA built with Astro.

## Stack

- **Astro** - Content-focused framework with minimal JS
- **Preact** - Lightweight React alternative for interactive islands
- **@vite-pwa/astro** - PWA support with service worker

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
  components/   # Interactive Preact components
  layouts/      # Page layouts
  pages/        # File-based routing
    api/        # API routes
public/         # Static assets & PWA icons
```

## PWA

The app is PWA-ready with:
- Service worker for offline support
- Install prompt on supported browsers
- Auto-update on new versions
