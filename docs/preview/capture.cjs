const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),output=path.join(root,'docs','screenshots');
fs.mkdirSync(output,{recursive:true});
let source=fs.readFileSync(path.join(root,'index.html'),'utf8');
const fixture=fs.readFileSync(path.join(__dirname,'fixture.js'),'utf8');
const clientTag='<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>';
assert.equal(source.split(clientTag).length,2);assert.equal(source.split('boot();').length,2);
source=source.replace(clientTag,()=>'<script>window.supabase={createClient:()=>Object.freeze({})};</script>').replace('boot();',()=>fixture);
const origin='https://family-rhythms-example.invalid/';
const photoPool=new Set([...source.slice(source.indexOf('const photoPools='),source.indexOf('function centralDayNumber')).matchAll(/"([A-Za-z0-9_-]{11})"/g)].map(m=>m[1]));
// Exact public image URLs verified on the corresponding Unsplash photo pages.
const photoURLs={
  "C3XFOAc2Va8": "https://images.unsplash.com/photo-1774112034535-f037b32b5884?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "QCJRTBkVq4Y": "https://images.unsplash.com/photo-1792706886854-54db96460d9b?q=80&w=891&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "hCOTOIdpjgM": "https://images.unsplash.com/photo-1758195437166-a95e62c0590f?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
};
const cache=new Map();
const fixedTime=hour=>new Date(Date.UTC(2026,11,23,hour+6));
async function routeHandler(route){
 const url=route.request().url();
 if(url===origin)return route.fulfill({status:200,contentType:'text/html; charset=utf-8',body:source});
 const uri=new URL(url),m=uri.pathname.match(/^\/photos\/([A-Za-z0-9_-]{11})\/download$/);
 if(uri.protocol==='https:'&&uri.hostname==='unsplash.com'&&m&&photoPool.has(m[1])){
   try{
     if(!cache.has(url)){
       assert.ok(photoURLs[m[1]],'Expected verified photo ID '+m[1]);
       const response=await route.fetch({url:photoURLs[m[1]],timeout:25000,maxRedirects:4,maxRetries:1}),contentType=response.headers()['content-type']||'';
       assert.ok(response.ok()&&contentType.startsWith('image/'),[response.status(),contentType,url].join(' '));
       const body=await response.body();assert.ok(body.length>5000);cache.set(url,{body,contentType});
       console.log('Downloaded real header:',m[1],body.length,contentType);
     }
     return route.fulfill({status:200,...cache.get(url)});
   }catch(err){console.error('Header fetch failed:',url,err.message);return route.abort()}
 }
 return route.abort();
}
async function waitHeader(page){
 await page.waitForFunction(()=>{const img=document.querySelector('#headerScenery .ambientReal');return img&&img.complete&&img.naturalWidth>0&&Number(getComputedStyle(img).opacity)>0.99},null,{timeout:35000});
 console.log('Header verified:',await page.locator('#headerScenery .ambientReal').getAttribute('src'));
}
async function makePage(browser,width,height,hour,mobile=false){
 const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:2,isMobile:mobile,hasTouch:mobile,timezoneId:'America/Chicago',reducedMotion:'reduce',serviceWorkers:'block'}),errors=[],page=await context.newPage();
 page.on('pageerror',error=>errors.push(error.message));await page.route('**/*',routeHandler);await page.clock.setFixedTime(fixedTime(hour));await page.goto(origin);
 await page.locator('#nav button[data-tab="Today"]').waitFor();assert.equal((await page.locator('#siteTitle').textContent()).trim(),'Smith Family Rhythms');await waitHeader(page);
 return {context,page,errors};
}
async function shot(page,errors,name){
 await page.evaluate(()=>window.scrollTo(0,0));await waitHeader(page);await page.waitForTimeout(200);
 assert.deepEqual(errors,[]);assert.ok(await page.locator('#view').isVisible());assert.ok(!(await page.locator('#startup').isVisible()));
 await page.screenshot({path:path.join(output,name),animations:'disabled'});console.log('Captured',name);
}
async function setHour(page,hour){await page.clock.setFixedTime(fixedTime(hour));await page.evaluate(()=>render());await waitHeader(page)}
const tab=(page,name)=>page.locator('#nav button[data-tab="'+name+'"]').click();
(async()=>{
 const browser=await chromium.launch();
 try{
   const desktop=await makePage(browser,820,1140,9);await shot(desktop.page,desktop.errors,'home.png');await desktop.context.close();
   const {context,page,errors}=await makePage(browser,390,1000,12,true);
   assert.equal(await page.locator('[data-task-note="h11"][data-task-person="Eli"]').textContent(),'Reading and math');
   await shot(page,errors,'mobile-today.png');
   await page.evaluate(()=>setHabitSwipe(document.querySelector('[data-habit-swipe=h11]'),true));
   assert.equal(await page.locator('[data-habit-swipe="h11"] .habitSwipeDelete').getAttribute('aria-hidden'),'false');
   await shot(page,errors,'mobile-habit-actions.png');
   await page.evaluate(()=>closeHabitSwipes());
   await tab(page,'Progress');await setHour(page,17);assert.ok(await page.locator('#pillar-togetherness').isVisible());await page.locator('#pillar-togetherness summary').click();await shot(page,errors,'mobile-rhythms.png');
   await tab(page,'Calendar');await setHour(page,9);await shot(page,errors,'mobile-calendar.png');
   await tab(page,'Meals');await setHour(page,18);assert.ok(await page.locator('[data-compact-fold="weekly-dinner"]').isVisible());await shot(page,errors,'mobile-meals.png');
   await page.locator('[data-meal-section="Groceries"]').click();await setHour(page,12);await shot(page,errors,'mobile-groceries.png');await context.close();
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
