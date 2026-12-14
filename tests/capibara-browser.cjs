const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const out = process.argv[2];
(async () => {
 const browser = await chromium.launch({headless: process.env.CAPIBARA_HEADED !== "1"}); const results=[];
 try {
 for (const [name,width,height,mobile] of [['pc',1920,1080,false],['laptop',1366,768,false],['mobile',390,844,true],['low',360,640,true],['small',320,568,true]]) {
  const page=await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1}); const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const response=await page.goto('http://127.0.0.1:4174/',{waitUntil:'domcontentloaded'});
  await page.locator('.public-fx-section').first().waitFor({timeout:30000});
  await page.waitForTimeout(4500); // allow staged entrance animations to settle
  await page.screenshot({path:path.join(out,`${name}-home.png`)});
  const metrics=await page.evaluate(async()=>{
    const frames=[]; let last=performance.now();const start=last;const max=Math.max(0,document.documentElement.scrollHeight-innerHeight);
    await new Promise(resolve=>{function tick(now){frames.push(now-last);last=now;window.scrollTo(0,max*Math.min((now-start)/2500,1));if(now-start<2500)requestAnimationFrame(tick);else resolve();}requestAnimationFrame(tick);});
    const images=Array.from(document.images).filter(i=>i.complete&&!i.naturalWidth).map(i=>i.getAttribute('src'));
    return {viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,approxFps:Math.round(1000*frames.length/frames.reduce((a,b)=>a+b,0)),brokenImages:images,resources:performance.getEntriesByType('resource').length};
  });
  await page.goto('http://127.0.0.1:4174/login',{waitUntil:'domcontentloaded'});
  const card=page.locator('.login-card');await card.waitFor({timeout:30000});
  const color=await card.evaluate(el=>getComputedStyle(el).backgroundColor);
  await page.waitForTimeout(4500);
  await page.screenshot({path:path.join(out,`${name}-login.png`)});
  const pass=response?.ok() && metrics.scrollWidth<=metrics.viewport+2 && errors.length===0 && metrics.brokenImages.length===0 && color === "rgb(0, 0, 0)";
  results.push({name,width,height,status:response?.status(),color,...metrics,errors,pass,performanceTarget:mobile?30:45,performancePass:metrics.approxFps>=(mobile?30:45)});await page.close();
 }
 } finally {await browser.close();fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(results,null,2));console.table(results.map(({name,approxFps,scrollWidth,viewport,color,pass,performancePass})=>({name,approxFps,scrollWidth,viewport,color,pass,performancePass})));}
 if(results.some(x=>!x.pass))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
