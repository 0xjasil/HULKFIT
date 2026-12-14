import { chromium } from "playwright";
const b = await chromium.launch();
const p = await (await b.newContext({viewport:{width:1440,height:900}})).newPage();
await p.goto("http://127.0.0.1:3100/", {waitUntil:"networkidle"});
await p.evaluate(()=>scrollTo(0,document.body.scrollHeight)); await p.waitForTimeout(800);
await p.screenshot({path:"E:/tmp/barrys/local/f-app-footer.png"});
const s = await p.evaluate(()=>getComputedStyle(document.querySelector('.app-card__phone')).filter);
console.log(s);
await b.close();
