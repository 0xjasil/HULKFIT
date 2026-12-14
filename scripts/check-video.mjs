import { chromium } from "playwright";
const b = await chromium.launch();
const ctx = await b.newContext({viewport:{width:1440,height:900}});
const p = await ctx.newPage();
await p.goto("http://127.0.0.1:3100/", {waitUntil:"networkidle"});
await p.waitForTimeout(3500);
await p.screenshot({path:"E:/tmp/barrys/local/v-hero.png", clip:{x:0,y:0,width:1440,height:900}});
const info = await p.evaluate(()=>({
  nav:[...document.querySelectorAll('.primary-nav a')].map(a=>a.textContent),
  filter:getComputedStyle(document.querySelector('.hero__media video')).filter,
  welcomeFont:getComputedStyle(document.querySelector('.welcome__heading')).fontFamily,
  welcomeColor:getComputedStyle(document.querySelector('.welcome__heading')).color,
  bgImg:(()=>{const r=document.querySelector('.welcome__bg-img').getBoundingClientRect(); return {w:Math.round(r.width),h:Math.round(r.height)};})(),
  appColor:getComputedStyle(document.querySelector('.app-card')).color,
}));
console.log(JSON.stringify(info));
await p.evaluate(()=>scrollTo(0,650)); await p.waitForTimeout(800);
await p.screenshot({path:"E:/tmp/barrys/local/v-welcome.png", clip:{x:0,y:0,width:1440,height:600}});
await p.evaluate(()=>scrollTo(0,document.body.scrollHeight)); await p.waitForTimeout(1000);
await p.screenshot({path:"E:/tmp/barrys/local/v-footer.png"});
await b.close();
