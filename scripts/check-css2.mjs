import { chromium } from "playwright";
const b = await chromium.launch();
const p = await (await b.newContext({viewport:{width:1440,height:900}})).newPage();
await p.goto("http://127.0.0.1:3100/", {waitUntil:"networkidle"});
const r = await p.evaluate(()=>{
  const q = s => document.querySelector(s);
  const cs = e => e ? {color:getComputedStyle(e).color, bg:getComputedStyle(e).backgroundColor} : null;
  return {timelineP:cs(q('.timeline-item p')), redH2:cs(q('.red-room h2')), instH2:cs(q('.instructors__body h2')), toggle:cs(q('.toggle button')), tag:cs(q('.tag')), bodyBg:cs(document.body).bg};
});
console.log(JSON.stringify(r));
await p.evaluate(()=>scrollTo(0,400)); await p.waitForTimeout(600);
await p.screenshot({path:"E:/tmp/barrys/local/hulk-scrolled.png"});
await b.close();
