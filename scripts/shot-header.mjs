import { chromium } from "playwright";
const b = await chromium.launch();

async function shot(w, h, name) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })).newPage();
  await p.goto("http://127.0.0.1:3100/", { waitUntil: "networkidle" });
  await p.waitForTimeout(900);
  const d = await p.evaluate(() => {
    const g = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right)]; };
    return { brand: g(".brand img"), navStart: g(".primary-nav a"), navEnd: g(".header-actions .btn:last-child"), reviews: g(".reviews"), instructors: g(".instructors"), hero: g(".hero__content"), overflow: document.documentElement.scrollWidth };
  });
  console.log(w, JSON.stringify(d));
  await p.screenshot({ path: `E:/tmp/barrys/local/header-${name}.jpg`, type: "jpeg", quality: 65, clip: { x: 0, y: 0, width: w, height: Math.min(h, 260) } });
}

await shot(1440, 900, "1440");
await shot(1280, 800, "1280");
await shot(390, 844, "390");
await b.close();
