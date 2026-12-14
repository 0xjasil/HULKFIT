# Barry's Homepage Recreation

A responsive recreation of the Barry's fitness homepage (https://www.barrys.com/) following their design system specifications.

## 🏋️ Overview

This project recreates the Barry's fitness website homepage with full responsive design for both large and small screens. It follows the design system tokens and guidelines extracted from the original site.

## 📁 Project Structure

```
phulk/
├── index.html      # Main HTML structure
├── styles.css      # Complete CSS with design tokens
├── script.js       # Interactive functionality
└── README.md       # Project documentation
```

## 🎨 Design System Tokens

### Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | `#000000` | Text Primary |
| `--color-accent` | `#D6001A` | Accent/CTA |
| `--color-secondary-promo` | `#EA3805` | Text Secondary |
| `--color-background` | `#F7F7F7` | Background |
| `--color-surface` | `#EBEAE8` | Surface |
| `--color-white` | `#FFFFFF` | Text Light |

### Typography
- **Font Stack:** Inter (with fallbacks to system fonts)
- **Scale:** 12px → 14px → 16px → 32px → 48px → 64px → 80px
- **Weights:** 400 (Regular) · 600 (Semibold) · 700 (Bold)

### Spacing
- **Base Unit:** 8px
- **Scale:** 8px → 12px → 16px → 20px → 24px → 32px → 40px → 56px → 112px → 160px

### Border Radius
- **Small:** 8px (cards, buttons)
- **Medium:** 40px (large elements)

## 🖥️ Sections

1. **Navigation** - Fixed header with responsive mobile menu
2. **Hero** - Full-viewport with animated background
3. **Workout Split** - RUN x LIFT feature cards
4. **Instructors** - Dark section with CTA
5. **Beyond Workout** - Amenities grid (Fuel Bar, Locker Rooms, Shop)
6. **Community Stats** - 8+ Million Strong counter
7. **Testimonials** - Customer reviews grid
8. **CTA Section** - Final conversion section
9. **Footer** - Links, social, legal

## 📱 Responsive Breakpoints

- **Desktop:** > 1024px (full navigation, multi-column grids)
- **Tablet:** 768px - 1024px (adjusted layouts)
- **Mobile:** < 768px (hamburger menu, single column)

## ✨ Features

- **Responsive Design** - Adapts seamlessly to all screen sizes
- **CSS Custom Properties** - Design tokens for easy theming
- **Smooth Animations** - Fade-in effects, parallax scrolling
- **Accessibility** - Keyboard navigation, ARIA labels, focus states
- **Performance** - Minimal JavaScript, CSS transitions
- **Mobile Menu** - Animated hamburger with focus trap

## 🚀 Getting Started

### Option 1: Open Directly
Simply open `index.html` in your web browser.

### Option 2: Local Server
```bash
# Using Python
python -m http.server 8000

# Using Node.js (npx)
npx serve

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## 🔧 Customization

### Change Colors
Edit the CSS custom properties in `styles.css`:
```css
:root {
    --color-accent: #D6001A; /* Change to your brand color */
    --color-primary: #000000;
}
```

### Change Fonts
Update the font-family in the `:root` section and the Google Fonts link in `index.html`.

### Modify Content
All content is in `index.html` - edit text directly in the HTML elements.

## 📝 Design Decisions

1. **Inter Font** - Used as a modern alternative to Antenna (proprietary font)
2. **Gradient Backgrounds** - Placeholder for video/image backgrounds
3. **CSS Animations** - Hardware-accelerated transforms and opacity
4. **Semantic HTML** - Proper heading hierarchy and landmark elements

## ✅ Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome for Android)

## 📄 License

This is a recreation project for educational/demonstration purposes. Barry's is a registered trademark of Barry's Bootcamp.

---

**Original Site:** https://www.barrys.com/
# HULKFIT
