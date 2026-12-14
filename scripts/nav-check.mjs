import { chromium } from "playwright";
const b = await chromium.launch();
for (const w of [1440, 1366, 1200, 1100]) {
  const p = await (await b.newContext({viewport:{width:w,height:300}})).newPage();
  await p.goto("http://127.0.0.1:3100/", {waitUntil:"networkidle"});
  await p.waitForTimeout(500);
  await p.screenshot({path:`E:/tmp/barrys/local/nav-${w}.png`, clip:{x:0,y:0,width:w,height:110}});
  const r = await p.evaluate(()=>{
    const nav = document.querySelector('.primary-nav').getBoundingClientRect();
    const act = document.querySelector('.header-actions').getBoundingClientRect();
    return {navRight:Math.round(nav.right), actLeft:Math.round(act.left), items:[...document.querySelectorAll('.primary-nav a')].map(a=>a.textContent)};
  });
  console.log(w, JSON.stringify(r));
  await p.close();
}
await b.close();
