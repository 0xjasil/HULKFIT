import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE = path.join(process.env.TEMP || "/tmp", "barrys");
const OUT = path.join(BASE, "imgs");
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 900, height: 1200 } });
const names = ["testimonial-1.avif", "testimonial-2.avif", "testimonial-3.avif"];
const html = `<body style="margin:0;display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;background:#222">${names
  .map(
    (n) =>
      `<div><div style="color:#fff;font:14px sans-serif">${n}</div><img src="file:///${path.resolve("public/media", n).replace(/\\/g, "/")}" style="width:100%;height:500px;object-fit:cover"></div>`
  )
  .join("")}</body>`;
fs.writeFileSync(path.join(OUT, "images.html"), html);
await page.goto("file:///" + path.join(OUT, "images.html").replace(/\\/g, "/"));
await page.waitForTimeout(1500);
await page.screenshot({ path: path.join(OUT, "reviews.jpg"), type: "jpeg", quality: 80 });
await browser.close();
console.log("ok");
