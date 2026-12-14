import { chromium } from "playwright";
const b = await chromium.launch();
const p = await (await b.newContext({viewport:{width:390,height:844}, isMobile:true, hasTouch:true})).newPage();
await p.goto("http://127.0.0.1:3100/", {waitUntil:"networkidle"});
await p.waitForTimeout(1500);
await p.evaluate(()=>scrollTo(0,650)); await p.waitForTimeout(500);
await p.screenshot({path:"E:/tmp/barrys/local/g-mob-welcome.png"});
console.log(await p.evaluate(()=>getComputedStyle(document.querySelector('.welcome__mobile h2')).fontFamily));
await b.close();
