import { chromium } from "playwright";
const b = await chromium.launch();
const ctx = await b.newContext({viewport:{width:1440,height:900}});
const p = await ctx.newPage();
await p.goto("http://127.0.0.1:3100/", {waitUntil:"networkidle"});
await p.waitForTimeout(2500);
await p.evaluate(()=>scrollTo(0,600)); await p.waitForTimeout(600);
await p.screenshot({path:"E:/tmp/barrys/local/g-welcome.png"});
const info = await p.evaluate(()=>({
  font: getComputedStyle(document.querySelector('.welcome__heading')).fontFamily,
  size: getComputedStyle(document.querySelector('.welcome__heading')).fontSize,
  bg: (()=>{const r=document.querySelector('.welcome__bg-img').getBoundingClientRect(); return {w:Math.round(r.width),h:Math.round(r.height)};})(),
  loaded: document.fonts.check('40px "Permanent Marker"'),
}));
console.log(JSON.stringify(info));
// scroll to instructors / amenities / reviews positions
const pos = await p.evaluate(()=>[...document.querySelectorAll('.instructors, .amenities, .reviews')].map(e=>({c:e.className, y:e.getBoundingClientRect().top+scrollY})));
console.log(JSON.stringify(pos));
for (const [i,y] of pos.map((o,i)=>[i,o.y])) {
  await p.evaluate(y=>scrollTo(0,y-80), y); await p.waitForTimeout(500);
  await p.screenshot({path:`E:/tmp/barrys/local/g-sec${i}.png`});
}
await b.close();
