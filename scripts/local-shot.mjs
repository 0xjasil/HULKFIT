import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE = path.join(process.env.TEMP || "/tmp", "barrys");
const OUT = path.join(BASE, "local");
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
for (const vp of [
  { name: "desktop", width: 1440, height: 900 },
  { name: "laptop", width: 1366, height: 768 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
  { name: "small", width: 375, height: 667 },
]) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.width < 800, hasTouch: vp.width < 800 });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:3100/", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(2000);
  if (vp.width < 800) {
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.8;
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(1200);
  }
  await page.screenshot({ path: `${OUT}/${vp.name}-full.png`, fullPage: true });
  const info = await page.evaluate(() => ({
    docH: document.documentElement.scrollHeight,
    heroH: document.querySelector(".hero")?.getBoundingClientRect().height,
    navH: document.querySelector(".site-header")?.getBoundingClientRect().height,
    overflowX: document.documentElement.scrollWidth > window.innerWidth,
    sections: [...document.querySelectorAll("main > section")].map((el) => {
      const r = el.getBoundingClientRect();
      return { cls: el.className, y: Math.round(r.top + scrollY), h: Math.round(r.height) };
    }),
  }));
  console.log(vp.name, JSON.stringify(info));
  if (vp.name === "mobile") {
    await page.locator(".burger").click();
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${OUT}/mobile-menu.png` });
  }
  await ctx.close();
}
await browser.close();
console.log("done");
