# Georgian New Testament PWA (Bachana Bregvadze Translation)

This is a modern, distraction-free web application for reading the Georgian New Testament.

## Features
- **Complete Text**: All 27 books and 260 chapters (scraped from orthodoxy.ge).
- **Premium Design**: Spiritual cream aesthetic with dark mode support.
- **Typography**: Optimized for Georgian with Noto Serif Georgian.
- **Search**: Fast, client-side, full-text search across the entire New Testament.
- **Offline Mode**: Progressive Web App (PWA) support for offline reading.
- **Customization**: Adjustable font size and line height.
- **Persistence**: Automatically remembers your last read chapter and settings.

## Getting Started
To run the app locally, simply open `index.html` in any modern web browser.

For PWA features (offline support, installation):
1. Serve the `satesto` directory via a local web server (e.g., `npx serve .`).
2. Open the provided URL in your browser.
3. Click "Install" in the browser address bar.

## Project Structure
- `index.html`: Main application interface and logic.
- `data.js`: Structured New Testament database.
- `manifest.json`: Web App Manifest for PWA installation.
- `sw.js`: Service Worker for offline caching.
- `scraper.js`: Node.js script used to generate `data.js`.

## Acknowledgments
- Text source: [orthodoxy.ge](https://www.orthodoxy.ge)
- Translation: Bachana Bregvadze
