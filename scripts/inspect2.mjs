import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE = path.join(process.env.TEMP || "/tmp", "barrys");
const OUT = path.join(BASE, "shots2");
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const report = {};

async function prep(page) {
  await page.goto("https://www.barrys.com/", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(2500);
  await page.evaluate(() => {
    for (const sel of ["#CybotCookiebotDialog", "#CybotCookiebotDialogBodyUnderlay", ".CybotEdge", "[id*=Cookiebot]"]) {
      document.querySelectorAll(sel).forEach((e) => e.remove());
    }
    document.body.style.overflow = "";
  });
  await page.waitForTimeout(500);
}

for (const vp of [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
]) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    isMobile: vp.width < 800,
    hasTouch: vp.width < 800,
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  await prep(page);
  await page.screenshot({ path: `${OUT}/${vp.name}-hero.png` });

  // structure of page wrapper
  report[vp.name] = await page.evaluate(() => {
    const out = [];
    const walk = (el, depth, maxDepth) => {
      if (depth > maxDepth) return;
      for (const c of el.children) {
        const r = c.getBoundingClientRect();
        out.push({
          depth,
          tag: c.tagName,
          cls: String(c.className).slice(0, 160),
          id: c.id,
          y: Math.round(r.top + window.scrollY),
          h: Math.round(r.height),
          w: Math.round(r.width),
          x: Math.round(r.x),
          bg: getComputedStyle(c).backgroundColor,
          txt: (c.innerText || "").trim().replace(/\s+/g, " ").slice(0, 90),
        });
        walk(c, depth + 1, maxDepth);
      }
    };
    walk(document.querySelector(".page-wrapper") || document.body, 0, 3);
    return out.filter((o) => o.h > 40);
  });

  // all background-image urls
  report[vp.name + "bgImages"] = await page.evaluate(() => [
    ...new Set(
      [...document.querySelectorAll("body *")]
        .map((el) => getComputedStyle(el).backgroundImage)
        .filter((b) => b && b !== "none")
        .map((b) => b.slice(0, 300))
    ),
  ]);

  // font faces
  report.fonts = await page.evaluate(() =>
    [...document.fonts].map((f) => ({ family: f.family, weight: f.weight, style: f.style, status: f.status }))
  );
  report.nav = await page.evaluate(() => {
    const nav = document.querySelector(".navbar") || document.querySelector("nav");
    return {
      html: nav ? nav.outerHTML.slice(0, 6000) : null,
      rect: nav ? nav.getBoundingClientRect().toJSON() : null,
    };
  });
  report.bodyTop = await page.evaluate(() => document.body.innerHTML.slice(0, 1500));

  if (vp.width < 800) {
    const burger = page.locator(".w-nav-button, .menu-button, [class*=hamburger]").first();
    if (await burger.count()) {
      await burger.click().catch(() => {});
      await page.waitForTimeout(900);
      await page.screenshot({ path: `${OUT}/mobile-menu.png` });
      report.mobileMenu = await page.evaluate(() => {
        const m = document.querySelector(".w-nav-overlay");
        return m ? { html: m.innerHTML.slice(0, 5000), rect: m.getBoundingClientRect().toJSON() } : null;
      });
    }
  } else {
    // hover nav link
    const link = page.locator(".nav_dropdown, .navbar a").nth(2);
    await link.hover().catch(() => {});
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${OUT}/desktop-hover.png` });
  }
  await context.close();
}

// scroll states desktop
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await prep(page);
const scrolls = [900, 1600, 2400, 3200, 4000, 4800];
for (const y of scrolls) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/desktop-scroll-${y}.png` });
}
await context.close();

await browser.close();
fs.writeFileSync(path.join(BASE, "report2.json"), JSON.stringify(report, null, 2));
console.log("done");
