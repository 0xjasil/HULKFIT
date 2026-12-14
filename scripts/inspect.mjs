import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE = path.join(process.env.TEMP || "/tmp", "barrys");
const OUT = path.join(BASE, "shots");
fs.mkdirSync(OUT, { recursive: true });

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "laptop", width: 1366, height: 768 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
  { name: "small", width: 375, height: 667 },
];

const browser = await chromium.launch();
const report = {};

for (const vp of viewports) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    isMobile: vp.width < 800,
    hasTouch: vp.width < 800,
    userAgent:
      vp.width < 800
        ? "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
        : undefined,
  });
  const page = await context.newPage();
  await page.goto("https://www.barrys.com/", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(3000);
  // scroll through page to trigger lazy content
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(2000);

  await page.screenshot({ path: `${OUT}/${vp.name}-full.png`, fullPage: true });

  report[vp.name] = await page.evaluate(() => {
    const abs = (el) => {
      const r = el.getBoundingClientRect();
      return {
        x: Math.round(r.x),
        y: Math.round(r.y + window.scrollY),
        w: Math.round(r.width),
        h: Math.round(r.height),
      };
    };
    const css = (el, props) => {
      const s = getComputedStyle(el);
      const o = {};
      for (const p of props) o[p] = s.getPropertyValue(p);
      return o;
    };
    const typo = ["font-family", "font-size", "font-weight", "line-height", "letter-spacing", "text-transform", "color"];
    const box = ["background-color", "padding", "margin", "display", "position", "top", "z-index", "max-width"];
    const data = { docHeight: document.documentElement.scrollHeight };

    data.typography = {};
    for (const sel of ["body", "h1", "h2", "h3", "h4", "p", "a", ".button", ".nav-link", "button"]) {
      const el = document.querySelector(sel);
      if (el) data.typography[sel] = { text: el.textContent.trim().slice(0, 40), ...css(el, typo) };
    }
    data.headings = [...document.querySelectorAll("h1,h2,h3,h4")].slice(0, 60).map((el) => ({
      tag: el.tagName,
      text: el.innerText.trim().slice(0, 80),
      cls: el.className,
      ...abs(el),
      ...css(el, typo),
    }));
    data.sections = [...document.querySelectorAll("section, header, footer, [class*='section']")]
      .filter((el) => el.getBoundingClientRect().height > 80)
      .slice(0, 80)
      .map((el) => ({
        tag: el.tagName,
        cls: String(el.className).slice(0, 120),
        id: el.id,
        ...abs(el),
        ...css(el, box),
      }));
    data.fixed = [...document.querySelectorAll("body *")]
      .filter((el) => getComputedStyle(el).position === "fixed")
      .slice(0, 30)
      .map((el) => ({ tag: el.tagName, cls: String(el.className).slice(0, 100), ...abs(el) }));
    data.images = [...document.querySelectorAll("img")].map((el) => ({
      src: el.currentSrc || el.src,
      alt: el.alt,
      ...abs(el),
      fit: getComputedStyle(el).objectFit,
      natural: `${el.naturalWidth}x${el.naturalHeight}`,
    }));
    data.videos = [...document.querySelectorAll("video")].map((el) => ({
      src: el.currentSrc,
      poster: el.poster,
      ...abs(el),
      fit: getComputedStyle(el).objectFit,
      autoplay: el.autoplay,
      loop: el.loop,
      muted: el.muted,
    }));
    data.links = [...document.querySelectorAll("a")].map((el) => ({
      text: el.innerText.trim().slice(0, 50),
      href: el.getAttribute("href"),
      cls: String(el.className).slice(0, 60),
    })).filter((l) => l.text).slice(0, 120);
    data.colors = (() => {
      const counts = {};
      for (const el of document.querySelectorAll("body *")) {
        const s = getComputedStyle(el);
        for (const c of [s.backgroundColor, s.color]) {
          if (c && c !== "rgba(0, 0, 0, 0)") counts[c] = (counts[c] || 0) + 1;
        }
      }
      return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 25);
    })();
    return data;
  });

  // top-level blocks screenshots
  const blocks = await page.evaluate(() => {
    const main = document.body;
    const out = [];
    const walk = (el, depth) => {
      for (const c of el.children) {
        const r = c.getBoundingClientRect();
        if (r.height > 300 && r.width > 300) {
          out.push({
            cls: String(c.className).slice(0, 80),
            tag: c.tagName,
            y: Math.round(r.top + window.scrollY),
            h: Math.round(r.height),
            depth,
          });
        }
      }
    };
    walk(document.body, 0);
    return out.filter((b) => b.y >= 0).slice(0, 40);
  });
  report[vp.name].blocks = blocks;
  let i = 0;
  for (const b of blocks) {
    if (b.h < 300 || b.h > 3000) continue;
    if (i > 25) break;
    try {
      await page.screenshot({
        path: `${OUT}/${vp.name}-block-${String(i).padStart(2, "0")}.png`,
        clip: { x: 0, y: b.y, width: vp.width, height: Math.min(b.h, 1600) },
        fullPage: true,
      });
      i++;
    } catch {}
  }
  await context.close();
}

await browser.close();
fs.writeFileSync(path.join(BASE, "report.json"), JSON.stringify(report, null, 2));
console.log("done", Object.keys(report));
