import { chromium } from "playwright";
import path from "path";

const BASE = path.join(process.env.TEMP || "/tmp", "barrys");
const OUT = path.join(BASE, "local");
const browser = await chromium.launch();

const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
page.on("console", (m) => { if (m.type() === "error") console.log("CONSOLE", m.text().slice(0, 300)); });
page.on("pageerror", (e) => console.log("PAGEERROR", e.message.slice(0, 300)));
await page.goto("http://127.0.0.1:3100/", { waitUntil: "networkidle" });
await page.waitForTimeout(3000);
console.log("burger count", await page.locator(".burger").count(), await page.locator(".burger").isVisible());
await page.locator(".burger").click();
await page.waitForTimeout(700);
console.log("menu class", await page.locator(".mobile-menu").getAttribute("class"));
await page.screenshot({ path: `${OUT}/menu-check.png` });
await page.locator(".mobile-close").click();
await page.waitForTimeout(500);
await page.evaluate(() => window.scrollTo(0, 900));
await page.waitForTimeout(700);
await page.screenshot({ path: `${OUT}/mobile-scrolled.png` });
await ctx.close();

const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const p2 = await ctx2.newPage();
await p2.goto("http://127.0.0.1:3100/", { waitUntil: "networkidle" });
await p2.waitForTimeout(2000);
await p2.evaluate(() => window.scrollTo(0, 900));
await p2.waitForTimeout(700);
await p2.screenshot({ path: `${OUT}/desktop-scrolled.png` });
// newsletter
await p2.locator("#first-name").fill("Buffy");
await p2.locator("#last-name").fill("Test");
await p2.locator("#email").fill("test@example.com");
await p2.locator("#studio").selectOption({ index: 1 });
await p2.locator(".newsletter__consent input").check();
await p2.locator(".newsletter__submit button").click();
await p2.waitForTimeout(500);
console.log("success", await p2.locator(".newsletter__success").isVisible());
await p2.locator(".newsletter").screenshot({ path: `${OUT}/newsletter-check.png` });
await browser.close();
console.log("done");
