import { chromium } from "playwright";
const b = await chromium.launch();
const ctx = await b.newContext({viewport:{width:390,height:844}, isMobile:true, hasTouch:true});
const p = await ctx.newPage();
await p.goto("http://127.0.0.1:3100/", {waitUntil:"networkidle"});
await p.locator(".burger").click();
await p.waitForTimeout(700);
await p.screenshot({path:"E:/tmp/barrys/local/hulk-menu.png"});
await b.close();
