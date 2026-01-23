# Georgian New Testament PWA (Bachana Bregvadze Translation)

**[Live Demo: georgian-new-testament.vercel.app](https://georgian-new-testament.vercel.app/)**

A modern, distraction-free web application for reading the Georgian New Testament anytime, anywhere. Built with performance and spirituality in mind.

## ✨ Key Features

### 📖 Reading Experience
- **Complete Text**: All 27 books and 260 chapters (Text source: [orthodoxy.ge](https://www.orthodoxy.ge)).
- **Smart Navigation**: "Continue Reading" shortcut on the home screen jumps you back to your last chapter.
- **Premium Typography**: Optimized with *Noto Serif Georgian* for excellent readability.
- **Customizable**: Adjustable font size and line height.

### 🎨 Themes & UI
- **Three Modes**:
    - ☀️ **Light**: Classic spiritual cream background.
    - 📜 **Sepia**: Warm, paper-like tone for reduced eye strain.
    - 🌙 **Dark**: Deep, high-contrast mode for night reading.
- **Responsive Design**: Fixed header limits, mobile-first layout, and smooth transitions.

### ❤️ Favorites & Sharing
- **Advanced Bookmarking**: Save verses to your Favorites.
- **Grid Layout**: View your saved verses in a beautiful card grid.
- **Management**: Delete individual favorites or clear all with one tap.
- **Social Sharing**: Share verses directly to social media with rich link previews (Open Graph) and automatic translator attribution.

### ⚡ Technical
- **Offline Capable (PWA)**: Works completely without internet after the first load. Installable on iOS and Android.
- **Fast Search**: Instant, client-side full-text search across the entire New Testament.
- **Data Persistence**: Automatically matches your system preferences and remembers your settings/progress.

## 🚀 Getting Started

To run the app locally:
1. Clone the repository.
2. Open `index.html` in your browser.

For PWA testing:
1. Serve the directory (e.g., `npx serve .`).
2. Open the local URL on your mobile device.

## 📁 Project Structure
- `index.html`: Main application interface and logic.
- `data.js`: Structured New Testament database.
- `manifest.json`: PWA Manifest (Icons, Name, Theme Colors).
- `sw.js`: Service Worker for offline asset caching.
- `icon.png` / `favicon.svg`: App icons for mobile and web.

## 🙏 Acknowledgments
- **Translation**: Bachana Bregvadze
- **Text Source**: [orthodoxy.ge](https://www.orthodoxy.ge)
