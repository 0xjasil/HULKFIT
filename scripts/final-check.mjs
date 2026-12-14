import { chromium } from "playwright";
const b = await chromium.launch();
for (const vp of [{n:"desk",w:1440,h:900},{n:"mob",w:390,h:844}]) {
  const ctx = await b.newContext({viewport:{width:vp.w,height:vp.h}, isMobile:vp.w<800, hasTouch:vp.w<800});
  const p = await ctx.newPage();
  await p.goto("http://127.0.0.1:3100/", {waitUntil:"networkidle"});
  await p.waitForTimeout(2500);
  await p.evaluate(()=>scrollTo(0,600)); await p.waitForTimeout(800);
  await p.screenshot({path:`E:/tmp/barrys/local/f-${vp.n}-welcome.png`});
  if (vp.n==="mob") {
    await p.evaluate(()=>scrollTo(0,0)); await p.waitForTimeout(400);
    await p.screenshot({path:"E:/tmp/barrys/local/f-mob-hero.png"});
    await p.locator(".burger").click(); await p.waitForTimeout(700);
    await p.screenshot({path:"E:/tmp/barrys/local/f-mob-menu.png"});
  }
  await ctx.close();
}
await b.close();
