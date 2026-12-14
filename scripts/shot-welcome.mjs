import { chromium } from "playwright";
const browser = await chromium.launch();

const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await desktop.newPage();
await page.goto("http://127.0.0.1:3100/", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
const el = page.locator(".welcome");
await el.scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
await el.screenshot({ path: "E:/tmp/barrys/local/welcome-desktop.jpg", type: "jpeg", quality: 60 });
console.log(
  await page.evaluate(() => {
    const h = document.querySelector(".welcome__heading");
    const img = document.querySelector(".welcome__bg-img");
    const cs = getComputedStyle(h);
    return {
      font: cs.fontFamily,
      color: cs.color,
      size: cs.fontSize,
      logoW: getComputedStyle(img).width,
      loaded: document.fonts.check("16px 'Permanent Marker'"),
    };
  })
);

const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } });
const mp = await mobile.newPage();
await mp.goto("http://127.0.0.1:3100/", { waitUntil: "networkidle" });
await mp.waitForTimeout(1200);
const mel = mp.locator(".welcome__mobile");
await mel.scrollIntoViewIfNeeded();
await mp.waitForTimeout(400);
await mel.screenshot({ path: "E:/tmp/barrys/local/welcome-mobile.jpg", type: "jpeg", quality: 70 });
console.log(
  await mp.evaluate(() => {
    const img = document.querySelector(".welcome__mobile-emblem");
    const h = document.querySelector(".welcome__mobile h2");
    return { logoW: getComputedStyle(img).width, font: getComputedStyle(h).fontFamily };
  })
);

await browser.close();
