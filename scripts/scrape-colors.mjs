import { chromium } from "playwright";

const URL = "https://www.barrys.com/";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

await page.goto(URL, { waitUntil: "networkidle", timeout: 60000 });

// ── 1. CSS custom-property values set on :root ──────────────────────────────
const cssVars = await page.evaluate(() => {
  const style = getComputedStyle(document.documentElement);
  const names = [
    "--black", "--ink", "--red", "--orange", "--bg", "--surface",
    "--grey", "--line", "--white",
    // common alternate names the site might use
    "--color-primary", "--color-bg", "--color-surface", "--color-accent",
    "--color-secondary", "--color-dark", "--color-light", "--color-mid",
  ];
  const out = {};
  for (const n of names) {
    const v = style.getPropertyValue(n).trim();
    if (v) out[n] = v;
  }
  return out;
});

// ── 2. ALL inline custom-property declarations across every stylesheet ───────
const allVars = await page.evaluate(() => {
  const result = {};
  for (const sheet of document.styleSheets) {
    let rules;
    try { rules = [...sheet.cssRules]; } catch { continue; }
    for (const rule of rules) {
      if (!rule.style) continue;
      for (const prop of rule.style) {
        if (prop.startsWith("--")) {
          result[prop] = rule.style.getPropertyValue(prop).trim();
        }
      }
    }
  }
  return result;
});

// ── 3. Computed background-color + color for key landmark elements ───────────
const landmarks = await page.evaluate(() => {
  const selectors = {
    "body":           "body",
    "header":         "header, .site-header, [class*='header'], nav",
    "hero":           "[class*='hero']",
    "nav-link":       "nav a, header a",
    "primary-btn":    "a.btn, button.btn, [class*='btn--primary'], [class*='btn-primary']",
    "outline-btn":    "[class*='btn--outline'], [class*='btn-outline']",
    "light-btn":      "[class*='btn--light'], [class*='btn-light']",
    "footer":         "footer",
    "footer-bg":      "footer, [class*='footer']",
    "tag/badge":      "[class*='tag'], [class*='badge'], [class*='label']",
    "eyebrow/label":  "[class*='eyebrow'], [class*='label'], [class*='overline']",
    "card":           "[class*='card'], [class*='-card']",
    "section-dark":   "section[class*='dark'], [class*='red-room'], [class*='instructors']",
    "timeline-dot":   "[class*='dot'], [class*='timeline']",
    "review-stars":   "[class*='star'], [class*='review']",
    "input":          "input[type='text'], input[type='email']",
    "search-btn":     "form button[type='submit']",
  };

  const getColors = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return null;
    const cs = getComputedStyle(el);
    return {
      selector,
      tag: el.tagName,
      class: el.className,
      bg: cs.backgroundColor,
      color: cs.color,
      borderColor: cs.borderColor,
    };
  };

  const result = {};
  for (const [name, sel] of Object.entries(selectors)) {
    result[name] = getColors(sel);
  }
  return result;
});

// ── 4. Font families actually in use ─────────────────────────────────────────
const fonts = await page.evaluate(() => {
  const families = new Set();
  for (const sheet of document.styleSheets) {
    let rules;
    try { rules = [...sheet.cssRules]; } catch { continue; }
    for (const rule of rules) {
      if (rule.style?.fontFamily) {
        families.add(rule.style.fontFamily.replace(/['"]/g, "").trim());
      }
    }
  }
  return [...families];
});

// ── 5. ALL unique bg/fg colors from every element (top-level scan) ───────────
const allColors = await page.evaluate(() => {
  const bgSet = new Set();
  const fgSet = new Set();
  const borderSet = new Set();

  document.querySelectorAll("*").forEach(el => {
    const cs = getComputedStyle(el);
    const bg = cs.backgroundColor;
    const fg = cs.color;
    const bc = cs.borderTopColor;

    // skip transparent / inherited defaults
    if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") bgSet.add(bg);
    if (fg && fg !== "rgba(0, 0, 0, 0)") fgSet.add(fg);
    if (bc && bc !== "rgba(0, 0, 0, 0)") borderSet.add(bc);
  });

  const toHex = (rgb) => {
    const m = rgb.match(/(\d+),\s*(\d+),\s*(\d+)/);
    if (!m) return rgb;
    return "#" + [m[1], m[2], m[3]]
      .map(n => parseInt(n).toString(16).padStart(2, "0"))
      .join("");
  };

  return {
    backgrounds: [...bgSet].map(toHex),
    foregrounds: [...fgSet].map(toHex),
    borders: [...borderSet].map(toHex),
  };
});

// ── 6. Screenshot for reference ───────────────────────────────────────────────
await page.screenshot({ path: "scripts/barrys-reference.png", fullPage: false });

await browser.close();

// ── Output ────────────────────────────────────────────────────────────────────
console.log(JSON.stringify({
  cssVarsOnRoot: cssVars,
  allCssVars: allVars,
  landmarks,
  fonts,
  allColors,
}, null, 2));
