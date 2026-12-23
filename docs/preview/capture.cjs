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
const photoURLs={"3oZBgFd5JHA":"https://images.unsplash.com/photo-1772460524366-bc0a8b78ba24?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D","R9tPheZuGnA":"https://images.unsplash.com/photo-1760479099643-b37a52e7c094?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D","f-ok8PHgN8M":"https://images.unsplash.com/photo-1791206296614-5d6e9dea7a3a?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D","7DlP-W1rC6I":"https://images.unsplash.com/photo-1632714393845-eaa280f5528b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"};
const cache=new Map();
const fixedTime=hour=>new Date(Date.UTC(2026,11,24,hour+6));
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
 try {
   let {context,page,errors}=await makePage(browser,390,1000,8,true);
   await page.locator('.todayProgressDisclosure summary').click();
   assert.equal(await page.locator('[data-progress-mode="People"]').getAttribute('aria-pressed'),'true');
   assert.ok(await page.locator('.progressChart').isVisible());
   await shot(page,errors,'mobile-progress.png');
   await context.close();

   ({context,page,errors}=await makePage(browser,390,1000,12,true));
   await tab(page,'Progress');
   await page.locator('[data-rhythm-section="Progress"]').click();
   await page.locator('[data-compact-fold="daily:Morning"] summary').click();
   await page.locator('[data-compact-fold="daily:Daytime"] summary').click();
   assert.ok(await page.getByText('School and learning',{exact:true}).isVisible());
   await shot(page,errors,'mobile-routines.png');
   await context.close();

   ({context,page,errors}=await makePage(browser,390,1000,18,true));
   await tab(page,'Calendar');
   await page.locator('[data-calendar-mode="List"]').click();
   assert.equal(await page.locator('[data-calendar-mode="List"]').getAttribute('aria-pressed'),'true');
   await shot(page,errors,'mobile-calendar-list.png');
   await context.close();

   ({context,page,errors}=await makePage(browser,390,1000,21,true));
   await page.evaluate(()=>{
      reflectionUser='Mama';reflectionLoadedFor=user.id;
      const answers={faith:{question:'Did you make time for God today?',answer:'Yes'},movement:{question:'Did you exercise or move intentionally today?',answer:'Yes'},outdoors:{question:'Did you spend time outside today?',answer:'Somewhat'}};
      reflectionRows=[
       {reflection_date:dateKey(d),answers,notes:'We made time to read together and went for a family walk.',next_step:'Make a little extra time outside tomorrow.'},
       {reflection_date:dateKey(shift(d,-1)),answers,notes:'A peaceful morning and a fun dinner together.',next_step:'Plan a family game.'},
       {reflection_date:dateKey(shift(d,-2)),answers,notes:'We made time for movement.',next_step:'Start the day with Scripture.'}
      ];
   });
   await tab(page,'Progress');
   await page.locator('[data-rhythm-section="Reflections"]').click();
   await page.locator('#view details summary').first().click();
   assert.ok(await page.getByText('We made time to read together and went for a family walk.').isVisible());
   await shot(page,errors,'mobile-reflections.png');
   await context.close();
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
