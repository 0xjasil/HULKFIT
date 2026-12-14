import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE = path.join(process.env.TEMP || "/tmp", "barrys");
const OUT = path.join(BASE, "shots3");
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.goto("https://www.barrys.com/", { waitUntil: "networkidle", timeout: 90000 });
await page.waitForTimeout(3000);
await page.evaluate(() => {
  for (const sel of ["#CybotCookiebotDialog", "#CybotCookiebotDialogBodyUnderlay", ".CybotEdge"]) {
    document.querySelectorAll(sel).forEach((e) => e.remove());
  }
});
await page.waitForTimeout(500);

const out = {};

out.tree = await page.evaluate(() => {
  const rows = [];
  const walk = (el, d) => {
    for (const c of el.children) {
      const r = c.getBoundingClientRect();
      const y = r.top + window.scrollY;
      if (r.height > 20 && d < 7 && y < 1700) {
        rows.push({
          d,
          tag: c.tagName,
          cls: String(c.className).slice(0, 90),
          y: Math.round(y),
          h: Math.round(r.height),
          x: Math.round(r.x),
          w: Math.round(r.width),
          txt: (c.innerText || "").trim().replace(/\s+/g, " ").slice(0, 50),
        });
        walk(c, d + 1);
      }
    }
  };
  walk(document.querySelector("main"), 0);
  return rows;
});

const sels = {
  hero: ".video_section",
  heroTitle: "h1",
  findStudio: ".find-a-studio-heading, [class*=find-studio]",
  nav: ".nav_container",
  navLink: ".navbar .nav-link, .navbar .w-nav-link",
  navCta: ".navbar .button, .navbar [class*=btn]",
  logo: ".navbar img",
  welcome: "[class*=welcome]",
  bestWorkout: "[class*=best-workout], [class*=video-description]",
  runHeading: ".workout-cards-container h2",
  card: ".workout-card, [class*=workout-card]",
  communityHeading: ".workout-footer-card h2",
  timelineItem: ".timeline__item",
  instructorCard: ".fitness-instructors-section",
  amenitiesWrap: ".the--lifestyle--wrapper",
  amenityCard: "[class*=lifestyle-card], [class*=amenities-card]",
  review: ".review-block",
  join: ".join-the--hussle",
  newsletter: ".newsletter-section",
  footer: ".footer-wrapper",
};
out.styles = await page.evaluate((sels) => {
  const res = {};
  for (const [k, sel] of Object.entries(sels)) {
    const el = document.querySelector(sel);
    if (!el) { res[k] = null; continue; }
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    res[k] = {
      rect: { x: r.x, y: r.y + scrollY, w: r.width, h: r.height },
      font: s.fontFamily, size: s.fontSize, weight: s.fontWeight, lh: s.lineHeight, ls: s.letterSpacing,
      tt: s.textTransform, color: s.color, bg: s.backgroundColor, pad: s.padding, mar: s.margin,
      radius: s.borderRadius, border: s.border, display: s.display, gap: s.gap, maxw: s.maxWidth,
      text: el.innerText.trim().slice(0, 80),
    };
  }
  return res;
}, sels);

out.anim = await page.evaluate(() => {
  const els = [...document.querySelectorAll("[data-w-id]")].filter((e) => {
    const s = getComputedStyle(e);
    return s.opacity !== "1" || (s.transform !== "none" && s.transform !== "matrix(1, 0, 0, 1, 0, 0)");
  });
  return els.slice(0, 40).map((e) => ({
    cls: String(e.className).slice(0, 70),
    y: Math.round(e.getBoundingClientRect().top + scrollY),
    opacity: getComputedStyle(e).opacity,
    transform: getComputedStyle(e).transform,
    transition: getComputedStyle(e).transition.slice(0, 80),
  }));
});

// nav at scroll
await page.evaluate(() => window.scrollTo(0, 700));
await page.waitForTimeout(600);
out.navScrolled = await page.evaluate(() => {
  const nav = document.querySelector(".navbar");
  const s = getComputedStyle(nav);
  return { bg: s.backgroundColor, style: nav.getAttribute("style"), h: nav.getBoundingClientRect().height };
});
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(800);

// hover nav
const locs = page.locator(".navbar .nav-link, .navbar .w-nav-link").first();
if (await locs.count()) { await locs.hover(); await page.waitForTimeout(400); }
out.navHover = await page.evaluate(() => {
  const dd = document.querySelector(".w-dropdown-list.w--open, .nav_dropdown-list");
  return dd ? { html: dd.outerHTML.slice(0, 3000), rect: dd.getBoundingClientRect().toJSON() } : null;
});
await page.screenshot({ path: `${OUT}/nav-hover.png` });
await page.evaluate(() => window.scrollTo(0, 700));
await page.waitForTimeout(700);
await page.screenshot({ path: `${OUT}/nav-scrolled.png` });

await context.close();

// mobile
const c2 = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const p2 = await c2.newPage();
await p2.goto("https://www.barrys.com/", { waitUntil: "networkidle", timeout: 90000 });
await p2.waitForTimeout(2500);
await p2.evaluate(() => document.querySelectorAll("#CybotCookiebotDialog,#CybotCookiebotDialogBodyUnderlay,.CybotEdge").forEach((e) => e.remove()));
await p2.locator(".w-nav-button").last().click({ force: true });
await p2.waitForTimeout(1200);
await p2.screenshot({ path: `${OUT}/mobile-menu-open.png` });
out.mobileMenu = await p2.evaluate(() => {
  const nav = document.querySelector(".w-nav-overlay");
  const menu = document.querySelector(".nav_menu, .w-nav-menu");
  return {
    overlay: nav ? nav.outerHTML.slice(0, 7000) : null,
    menuRect: menu ? menu.getBoundingClientRect().toJSON() : null,
    bodyBg: getComputedStyle(document.body).backgroundColor,
  };
});
out.mobileNav = await p2.evaluate(() => {
  const nav = document.querySelector(".navbar");
  return { html: nav.outerHTML.slice(0, 2500), rect: nav.getBoundingClientRect().toJSON() };
});
await c2.close();
await browser.close();

fs.writeFileSync(path.join(BASE, "report3.json"), JSON.stringify(out, null, 2));
console.log("ok");
