import { chromium } from "playwright";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://127.0.0.1:3100/", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
await page.screenshot({ path: "E:/tmp/barrys/local/page-now.jpg", type: "jpeg", quality: 50, fullPage: true });
const el = page.locator(".workout-split");
await el.scrollIntoViewIfNeeded();
await page.waitForTimeout(500);
await el.screenshot({ path: "E:/tmp/barrys/local/split-now.jpg", type: "jpeg", quality: 55 });
const info = await page.evaluate(() => {
  const pick = (s) => {
    const n = document.querySelector(s);
    return n ? getComputedStyle(n).filter : "missing";
  };
  return {
    img: pick(".workout-card__image img"),
    hero: pick(".hero__media video"),
    inst: pick(".instructors__image img"),
    cardW: document.querySelector(".workout-split__inner").getBoundingClientRect().width,
  };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
