import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

console.error('Navigating to barrys.com...');
await page.goto('https://www.barrys.com/', { waitUntil: 'networkidle', timeout: 60000 });
console.error('Page loaded');

// ── 1. CSS custom properties on :root ────────────────────────────────────────
const cssVars = await page.evaluate(() => {
  const s = getComputedStyle(document.documentElement);
  const names = ['--black','--ink','--red','--orange','--bg','--surface',
                 '--grey','--line','--white','--header-h'];
  const out = {};
  for (const n of names) {
    const v = s.getPropertyValue(n).trim();
    if (v) out[n] = v;
  }
  return out;
});

// ── 2. Computed bg / fg colors on key elements ───────────────────────────────
const elements = await page.evaluate(() => {
  const toHex = (rgb) => {
    if (!rgb) return null;
    const m = rgb.match(/(\d+),\s*(\d+),\s*(\d+)/);
    if (!m) return rgb;
    return '#' + [m[1], m[2], m[3]]
      .map(n => parseInt(n).toString(16).padStart(2, '0')).join('');
  };
  const snap = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return null;
    const cs = getComputedStyle(el);
    return {
      selector,
      tag: el.tagName,
      class: el.className.toString().slice(0, 80),
      bg:     toHex(cs.backgroundColor),
      color:  toHex(cs.color),
      border: toHex(cs.borderTopColor),
      fontSize: cs.fontSize,
      fontFamily: cs.fontFamily.slice(0, 60),
    };
  };

  return {
    body:           snap('body'),
    header:         snap('.site-header, header'),
    navLink:        snap('.nav-link'),
    btnPrimary:     snap('.btn:not(.btn--outline):not(.btn--light)'),
    btnLight:       snap('.btn--light'),
    btnOutline:     snap('.btn--outline'),
    eyebrow:        snap('.eyebrow'),
    tag:            snap('.tag'),
    workoutCard:    snap('.workout-card'),
    workoutBody:    snap('.workout-card__body'),
    workoutTitle:   snap('.workout-card__title'),
    workoutSub:     snap('.workout-card__sub'),
    workoutText:    snap('.workout-card__text'),
    proTip:         snap('.pro-tip'),
    community:      snap('.community'),
    timelineDot:    snap('.timeline-item__dot'),
    timelineH3:     snap('.timeline-item h3'),
    timelineP:      snap('.timeline-item p'),
    instructors:    snap('.instructors__card'),
    instructorsBody:snap('.instructors__body'),
    instructorsH2:  snap('.instructors__body h2'),
    instructorsP:   snap('.instructors__body p'),
    amenityCard:    snap('.amenity-card'),
    amenityH3:      snap('.amenity-card h3'),
    amenityP:       snap('.amenity-card p'),
    reviewCard:     snap('.review-card'),
    reviewText:     snap('.review-card__text'),
    reviewStars:    snap('.review-card__stars'),
    joinSection:    snap('.join'),
    newsletter:     snap('.newsletter'),
    newsletterH3:   snap('.newsletter h3'),
    fieldLabel:     snap('.field label'),
    fieldInput:     snap('.field input'),
    footer:         snap('footer'),
    footerLink:     snap('.footer__links a'),
    copyright:      snap('.copyright'),
  };
});

// ── 3. All unique background colors across the entire page ───────────────────
const allColors = await page.evaluate(() => {
  const toHex = (rgb) => {
    const m = rgb.match(/(\d+),\s*(\d+),\s*(\d+)/);
    if (!m) return rgb;
    return '#' + [m[1], m[2], m[3]]
      .map(n => parseInt(n).toString(16).padStart(2, '0')).join('');
  };
  const bgSet   = new Set();
  const fgSet   = new Set();
  document.querySelectorAll('*').forEach(el => {
    const cs = getComputedStyle(el);
    const bg = cs.backgroundColor;
    const fg = cs.color;
    if (bg && bg !== 'rgba(0, 0, 0, 0)') bgSet.add(toHex(bg));
    if (fg) fgSet.add(toHex(fg));
  });
  return {
    backgrounds: [...bgSet],
    foregrounds:  [...new Set([...fgSet])],
  };
});

// ── 4. Screenshot ─────────────────────────────────────────────────────────────
await page.screenshot({ path: 'scripts/barrys-reference.png', fullPage: false });
console.error('Screenshot saved');

await browser.close();

console.log(JSON.stringify({ cssVars, elements, allColors }, null, 2));
