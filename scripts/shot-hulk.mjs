import { chromium } from "playwright";
const browser = await chromium.launch();
for (const vp of [{n:"wide",w:1920,h:1000},{n:"desk",w:1440,h:900},{n:"mob",w:390,h:844}]) {
  const ctx = await browser.newContext({viewport:{width:vp.w,height:vp.h}, isMobile: vp.w<800, hasTouch: vp.w<800});
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:3100/", {waitUntil:"networkidle", timeout:90000});
  await page.waitForTimeout(1500);
  await page.screenshot({path:`/tmp/barrys/local/hulk-${vp.n}.png`, fullPage:false});
  const m = await page.evaluate(()=>({
    brand: (()=>{const e=document.querySelector('.brand img'); const r=e.getBoundingClientRect(); return {w:r.width,h:r.height,top:r.top};})(),
    docH: document.documentElement.scrollHeight,
    buttons: [...document.querySelectorAll('a.btn,button.btn')].slice(0,12).map(e=>({t:e.textContent.trim(), bg:getComputedStyle(e).backgroundColor, color:getComputedStyle(e).color})),
    h1: (()=>{const e=document.querySelector('.hero h1'); const r=e.getBoundingClientRect(); return {size:getComputedStyle(e).fontSize, w:r.width, lh:getComputedStyle(e).lineHeight};})(),
    studio: !!document.querySelector('.hero__studio-info'),
    heroSearch: !!document.querySelector('.studio-search')
  }));
  console.log(vp.n, JSON.stringify(m));
  await ctx.close();
}
await browser.close();
