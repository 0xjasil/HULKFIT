import { chromium } from "playwright";
import fs from "fs";
import path from "path";
const BASE = path.join(process.env.TEMP || "/tmp", "barrys");
const OUT = path.join(BASE, "shots4");
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const out = {};

const selectors = [
  ".welcome-to-barryws-image-home", ".home-welcome-barrys", ".first-class--wrapper",
  ".workout-desc-container", ".workout-bottom-triangle", ".the_workout",
  ".video_section .booking-form--wrapper", ".heading-video-2", ".embedded-booking-flow-wrapper-2",
  ".find-studio", ".hero-search", ".banner-heading-2", ".booking-form--wrapper",
  ".workout-wrapper-box", ".workout-card-title", ".workout-desc-box", ".workout-list-description-heading",
  ".workout-card", ".workout-card-img", ".pro-tip", ".pro-tip-text",
  ".workout-footer-card", ".workout-footer-heading", ".timeline__item", ".timeline__marker",
  ".timeline-h__dot", ".fitness-instructors-section", ".instructors-content", ".instructors-image",
  ".the--lifestyle--wrapper", ".image--box", ".card-title-text", ".review-block",
  ".review-content-box", ".join-the--hussle", ".newsletter-grid", ".footer-section",
  ".footer-grid-column", "[class*=app-]", "[class*=instructor]"
];

async function collect(page) {
  return page.evaluate((selectors) => {
    const res = {};
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (!el) continue;
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      if (r.width === 0) continue;
      res[sel] = {
        rect: { x: Math.round(r.x), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height) },
        font: s.fontFamily.split(",")[0], size: s.fontSize, weight: s.fontWeight, lh: s.lineHeight,
        ls: s.letterSpacing, tt: s.textTransform, color: s.color, bg: s.backgroundColor,
        pad: s.padding, radius: s.borderRadius, border: s.border, gap: s.gap, display: s.display,
        clip: s.clipPath, radius2: s.borderTopLeftRadius,
        text: el.innerText.trim().replace(/\s+/g, " ").slice(0, 70),
      };
    }
    return res;
  }, selectors);
}

for (const vp of [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
]) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.width < 800, hasTouch: vp.width < 800 });
  const page = await ctx.newPage();
  await page.goto("https://www.barrys.com/", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(2500);
  await page.evaluate(() => document.querySelectorAll("#CybotCookiebotDialog,#CybotCookiebotDialogBodyUnderlay,.CybotEdge").forEach((e) => e.remove()));
  await page.waitForTimeout(500);
  out[vp.name] = await collect(page);

  const targets = [
    [".welcome-to-barryws-image-home", "welcome"],
    ["h1", "hero-h1"],
    [".workout-desc-container", "best-workout"],
    [".workout-card", "cards"],
    [".workout-footer-card", "community"],
    [".fitness-instructors-section", "instructors"],
    [".the--lifestyle--wrapper", "lifestyle"],
    [".review-block", "reviews"],
    [".join-the--hussle", "join"],
    [".newsletter-section", "newsletter"],
    [".footer-wrapper", "footer"],
  ];
  for (const [sel, name] of targets) {
    const loc = page.locator(sel).first();
    if (!(await loc.count())) continue;
    try { await loc.scrollIntoViewIfNeeded(); await page.waitForTimeout(500); await loc.screenshot({ path: `${OUT}/${vp.name}-${name}.png` }); } catch {}
  }
  await ctx.close();
}

// initial load animation states: reload and sample at intervals
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("https://www.barrys.com/", { waitUntil: "domcontentloaded", timeout: 90000 });
const samples = [];
for (let i = 0; i < 8; i++) {
  await page.waitForTimeout(250);
  samples.push(await page.evaluate(() => {
    const h = document.querySelector("h1");
    const nav = document.querySelector(".navbar");
    const hero = document.querySelector(".video_section");
    const cs = h ? getComputedStyle(h) : null;
    return {
      t: performance.now(),
      h1: cs ? { op: cs.opacity, tr: cs.transform, cls: h.className } : null,
      navBg: getComputedStyle(nav).backgroundColor,
      heroOp: getComputedStyle(hero).opacity,
      heroTr: getComputedStyle(hero).transform,
    };
  }));
}
out.loadSamples = samples;
await ctx.close();
await browser.close();
fs.writeFileSync(path.join(BASE, "report4.json"), JSON.stringify(out, null, 2));
console.log("ok");
