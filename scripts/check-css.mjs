import { chromium } from "playwright";
const b = await chromium.launch();
const p = await (await b.newContext({viewport:{width:1440,height:900}})).newPage();
await p.goto("http://127.0.0.1:3100/", {waitUntil:"networkidle"});
const r = await p.evaluate(()=>{
  const q = s => document.querySelector(s);
  const cs = e => e ? {color:getComputedStyle(e).color, bg:getComputedStyle(e).backgroundColor, size:getComputedStyle(e).fontSize, weight:getComputedStyle(e).fontWeight} : null;
  return {
    timelineP: cs(q('.timeline-item p')),
    timelineRect: q('.timeline-item p')?.getBoundingClientRect().toJSON(),
    redH2: cs(q('.red-room h2')),
    instH2: cs(q('.instructors__body h2')),
    heroH1: cs(q('.hero h1')),
    heroH2: cs(q('.hero__search-head h2')),
    toggle: cs(q('.toggle button')),
    communityBg: cs(q('.community')),
    bodyBg: cs(document.body),
  };
});
console.log(JSON.stringify(r,null,1));
await b.close();
