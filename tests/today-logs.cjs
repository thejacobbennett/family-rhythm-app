const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),{chromium}=require('playwright'),os=require('os');
const demoDir=fs.mkdtempSync(path.join(os.tmpdir(),'family-rhythm-test-'));
let src=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const extractPolicy=s=>s.slice(s.indexOf('// Shared tracking policy.'),s.indexOf('\n}',s.indexOf('function trackingModeForDate'))+2);
assert.equal(extractPolicy(src),extractPolicy(fs.readFileSync(path.join(__dirname,'..','widget.js'),'utf8')),'widget and web tracking policies must match');
const mock = `<script>window.supabase={createClient:()=>({from(table){
  let op,payload,filters={};
  const q={update(x){op='update';payload=x;return q},insert(x){op='insert';payload=x;return q},select(){return q},eq(k,v){filters[k]=v;return q},delete(){op='delete';return q},in(k,v){filters[k]=v;return q},then(ok,fail){try{
    let rows=JSON.parse(localStorage.getItem('fixture:'+table)||'[]'),data=null;
    if(op==='update'){rows=rows.map(r=>r.id===filters.id?{...r,...payload}:r)}
    else if(op==='insert'){const r={...payload,id:'c'+(rows.length+1),completed_by:'demo-user'};rows.push(r);data=[{id:r.id}]}
    else if(op==='delete'){rows=rows.filter(r=>!(Array.isArray(filters.id)?filters.id.includes(r.id):r.id===filters.id))}
    localStorage.setItem('fixture:'+table,JSON.stringify(rows));
    ok({data,error:null})
  }catch(e){fail(e)}}};return q
}})};</script>`;
const fixture=`document.addEventListener('DOMContentLoaded',()=>{
 user={id:'demo-user',user_metadata:{display_name:'Alex'}};hid='demo-household';owner=true;
 siteTitle='Smith Family Rhythms';householdPeople=['Mama','Daddy','Eli','Nora'];profileNames={'demo-user':'Alex'};
 d=new Date();
 const item=(id,title,category,members,kind='Shared',order=0)=>({id,title,category,description:members.length>1?'Assigned multiple: '+JSON.stringify(members):members[0]==='Family'?'':'Assigned: '+members[0],completion_type:kind,frequency:'daily',active:true,sort_order:order,days_of_week:[0,1,2,3,4,5,6],date_overrides:{},created_at:'2026-12-01T12:00:00Z'});
 const initialHabits=[item('school','School and learning','Daytime',['Eli','Nora'],'Individual',1),item('activity','Music lesson','Daytime',['Nora'],'Individual',2),item('other','Arts and crafts','Daytime',['Eli'],'Individual',3),item('parent','Laundry','Daytime',['Mama'],'Individual',4),item('workout','Workout and shower','Workouts',['Mama','Daddy'],'Individual',1),item('shared','Unload dishwasher','Daytime',['Family'],'Shared',5),item('assigned','Prepare dinner','Daytime',['Mama','Daddy'],'Assigned',6)];
 if(new URLSearchParams(location.search).has('focused'))initialHabits.push(item('prayer','Morning chant, devotional and prayer','Morning',['Family'],'Shared',1),item('lesson','Activity or lesson for girls','Daytime',['Nora'],'Individual',7),item('family-dinner','Candlelit dinner and conversation','Evening',['Family'],'Shared',1),item('family-reading','Family reading','Evening',['Family'],'Shared',2),item('bedtime','7:45 girls bedtime','Evening',['Family'],'Shared',3),item('rest','Rest hour: Yoto books, art or quiet play','Daytime',['Family'],'Shared',9),item('chores','Make beds','Chores',['Family'],'Shared',1));
 initialHabits[0].date_overrides[dateKey(d)]={title:'School and learning',activity_notes:{Eli:'Reading practice'}};
 initialHabits[4].date_overrides[dateKey(d)]={workout_notes:{Daddy:'3-mile run'}};
 if(!localStorage.getItem('fixture:habits'))localStorage.setItem('fixture:habits',JSON.stringify(initialHabits));
 if(!localStorage.getItem('fixture:completions'))localStorage.setItem('fixture:completions','[]');
 load=async()=>{habits=JSON.parse(localStorage.getItem('fixture:habits'));comps=JSON.parse(localStorage.getItem('fixture:completions'))};
 load().then(()=>{hideApp(false);revealApp();status('');render()});
});`;
src=src.replace('<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>',mock);
assert.equal(src.split('boot();').length,2);src=src.replace('boot();',fixture);
fs.writeFileSync(path.join(demoDir,'demo.html'),src);
const authMock = `<script>
 let authCallback=null;
 const authCalls=[];
 const demoSession={user:{id:'auth-test-user',email:'parent@example.test',user_metadata:{display_name:'Parent'}}};
 window.authCalls=authCalls;
 window.emitAuth=(event,session)=>authCallback(event,session);
 window.supabase={createClient:()=>({
   auth:{
     onAuthStateChange(fn){authCallback=fn;setTimeout(()=>fn('INITIAL_SESSION',null),0);return {data:{subscription:{unsubscribe(){}}}}},
     async signUp(payload){authCalls.push({method:'signup',payload});return {data:{user:demoSession.user,session:null},error:null}},
     async signInWithPassword(payload){authCalls.push({method:'signin',payload});if(payload.password==='wrong-password')return {data:null,error:{message:'Invalid login credentials'}};setTimeout(()=>authCallback('SIGNED_IN',demoSession),0);return {data:{session:demoSession},error:null}},
     async resetPasswordForEmail(email,options){authCalls.push({method:'reset',email,options});return {data:{},error:null}},
     async updateUser(payload){authCalls.push({method:'update',payload});setTimeout(()=>authCallback('USER_UPDATED',demoSession),0);return {data:{user:demoSession.user},error:null}},
     async signOut(options){authCalls.push({method:'signout',options});setTimeout(()=>authCallback('SIGNED_OUT',null),0);return {data:null,error:null}}
   },from(){return {select(){return this},eq(){return Promise.resolve({data:[],error:null})}}}
 })};
 </script>`;
const authSrc=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8').replace('<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>',authMock);
fs.writeFileSync(path.join(demoDir,'auth.html'),authSrc);
async function checkDesktop(browser){
 const page=await browser.newPage({viewport:{width:1440,height:900},timezoneId:'America/Chicago'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
 await page.clock.setFixedTime(new Date('2026-12-21T18:00:00Z'));
 await page.goto('file://'+path.join(demoDir,'demo.html'));await page.locator('.todayWorkspace').waitFor();
 const nav=page.locator('#nav'),main=page.locator('#appMain'),workspace=page.locator('.todayWorkspace');
 const noOverflow=()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1);
 const bounds=async el=>{const b=await el.boundingBox();assert.ok(b);return b};
 const nb=await bounds(nav),mb=await bounds(main);
 assert.ok(nb.width>=190&&nb.width<=215);assert.ok(mb.width>900&&mb.x>nb.x+nb.width,'desktop main must not overlap the navigation rail');
 assert.equal(await nav.evaluate(el=>getComputedStyle(el).flexDirection),'column');
 assert.equal(await page.locator('#nav .desktopNavBrand').isVisible(),true);
 assert.equal(await page.locator('#nav [data-tab="Chat"]').isVisible(),true);
 assert.equal(await page.locator('#nav [data-tab="Settings"]').isVisible(),true);
 const cb=await bounds(page.locator('.todayMain')),xb=await bounds(page.locator('.todayContext'));
 assert.ok(cb.x+cb.width<=xb.x&&Math.abs(cb.y-xb.y)<3,'checklist and context must be side by side');
 assert.equal(await page.locator('#todayProgressDisclosure').evaluate(el=>el.open),true,'desktop progress should open by default');
 assert.equal(await page.locator('[data-habit-swipe="workout"] .checklistPersonNames').textContent(),'Mama, Daddy');
 assert.equal(await page.locator('.basicChecklist .simpleGroupHeading').count(),0,'historical checklist has no time-of-day groups');
 assert.ok(await page.locator('[data-habit-swipe="school"]').isVisible());
 const mama=page.locator('[data-person-check="workout"][data-participant="Mama"]'),daddy=page.locator('[data-person-check="workout"][data-participant="Daddy"]');
 await mama.check();await page.waitForFunction(()=>!busy);assert.equal(await mama.isChecked(),true);assert.equal(await daddy.isChecked(),false);
 assert.ok(await noOverflow(),'desktop Today must fit the viewport');
 await nav.locator('[data-tab="Calendar"]').click();await page.locator('[data-calendar-mode="Month"]').click();
 const month=await bounds(page.locator('.calendarGridPanel')),agenda=await bounds(page.locator('.agendaDay'));
 assert.ok(month.width>600&&month.x+month.width<=agenda.x,'desktop month and selected-day agenda should be adjacent');
 assert.ok(await noOverflow(),'desktop Calendar must fit the viewport');
 await page.locator('[data-calendar-mode="List"]').click();assert.equal(await page.locator('.agendaDay').count(),7);assert.ok(await noOverflow());
 await nav.locator('[data-tab="Progress"]').click();assert.equal(await page.locator('.calmIdentity').evaluate(el=>getComputedStyle(el).display),'grid');
 await nav.locator('[data-tab="Meals"]').click();const dinner=await bounds(page.locator('.mealFocus')),weekPlan=await bounds(page.locator('#view>.calmSection'));assert.ok(dinner.x+dinner.width<=weekPlan.x);
 await nav.locator('[data-tab="Chat"]').click();await page.locator('.chatPrivacy').waitFor();assert.equal(await nav.locator('[data-tab="Chat"]').getAttribute('aria-current'),'page');
 await nav.locator('[data-tab="Settings"]').click();assert.equal(await nav.locator('[data-tab="Settings"]').getAttribute('aria-current'),'page');
 await nav.locator('[data-tab="Today"]').click();await page.setViewportSize({width:1024,height:768});assert.ok(await noOverflow());assert.equal(await nav.evaluate(el=>getComputedStyle(el).flexDirection),'column');
 await page.setViewportSize({width:390,height:844});assert.equal(await nav.evaluate(el=>getComputedStyle(el).flexDirection),'row');assert.equal(await nav.locator('.desktopNavBrand').isVisible(),false);assert.equal(await nav.locator('[data-tab="Chat"]').isVisible(),false);
 assert.equal(await nav.locator('[data-tab="Settings"]').isVisible(),false);assert.equal(await page.locator('#chatToggle').isVisible(),true);
 await page.locator('.todayWorkspace').waitFor({state:'detached'});assert.equal(await page.locator('.basicChecklist').isVisible(),true);assert.ok(await noOverflow(),'responsive resize back to mobile must not overflow');
 assert.deepEqual(errors,[]);await page.close();console.log('PASS: desktop rail navigation, side-by-side Today, responsive calendar/list, Rhythms and Meals layouts, independent workout check-offs, tablet and mobile resize.');
}
async function checkLandscape(browser){
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,timezoneId:'America/Chicago'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
 await page.clock.setFixedTime(new Date('2026-12-21T18:00:00Z'));
 await page.goto('file://'+path.join(demoDir,'demo.html'));await page.locator('#todayProgressDisclosure').waitFor();
 const nav=page.locator('#nav'),panel=page.locator('#todayProgressDisclosure'),workspace=page.locator('.todayWorkspace');
 const noOverflow=()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1);
 const bounds=async el=>{const b=await el.boundingBox();assert.ok(b);return b};
 const sideBySide=async(left,right)=>{const a=await bounds(left),b=await bounds(right);assert.ok(a.x+a.width<=b.x+1&&Math.abs(a.y-b.y)<3,'landscape panels must be side by side')};
 assert.equal(await nav.evaluate(el=>getComputedStyle(el).flexDirection),'row');
 assert.equal(await panel.evaluate(el=>el.open),false);
 const selectedDate=await page.locator('#date').textContent();
 await page.setViewportSize({width:844,height:390});await workspace.waitFor();
 await page.locator('#nav [data-tab="Settings"]').waitFor();
 assert.equal(await nav.evaluate(el=>getComputedStyle(el).flexDirection),'column');
 assert.ok((await bounds(nav)).width<90,'phone landscape navigation should use a compact rail');
 assert.equal(await page.locator('#chatToggle').isVisible(),false);
 assert.equal(await panel.evaluate(el=>el.open),true,'desktop progress should default open after rotation');
 assert.equal(await page.locator('#date').textContent(),selectedDate);
 await sideBySide(page.locator('.todayMain'),page.locator('.todayContext'));
 assert.ok(await noOverflow(),'844px landscape Today must fit the viewport');
 const mama=page.locator('[data-person-check="workout"][data-participant="Mama"]');
 await mama.check();await page.waitForFunction(()=>!busy);assert.equal(await mama.isChecked(),true);
 await nav.locator('[data-tab="Calendar"]').click();await page.locator('[data-calendar-mode="Month"]').click();
 await sideBySide(page.locator('.calendarGridPanel'),page.locator('.agendaDay'));assert.ok(await noOverflow(),'844px landscape Calendar must fit the viewport');
 await nav.locator('[data-tab="Meals"]').click();await sideBySide(page.locator('.mealFocus'),page.locator('#view>.calmSection'));assert.ok(await noOverflow(),'landscape Meals must fit the viewport');
 await nav.locator('[data-tab="Today"]').click();
 await page.setViewportSize({width:667,height:375});await sideBySide(page.locator('.todayMain'),page.locator('.todayContext'));assert.ok(await noOverflow(),'667px landscape Today must fit the viewport');
 await page.setViewportSize({width:568,height:320});await workspace.waitFor({state:'detached'});assert.equal(await nav.evaluate(el=>getComputedStyle(el).flexDirection),'column');assert.ok(await noOverflow(),'very small landscape screens use a desktop rail without forcing two columns');
 await page.setViewportSize({width:390,height:844});await page.locator('#nav [data-tab="Settings"]').waitFor({state:'detached'});
 assert.equal(await nav.evaluate(el=>getComputedStyle(el).flexDirection),'row');
 assert.equal(await panel.evaluate(el=>el.open),false,'rotation back restores portrait progress preference');
 assert.equal(await page.locator('#chatToggle').isVisible(),true);
 assert.equal(await page.locator('.basicChecklist .simpleGroupHeading').count(),0);
 assert.equal(await mama.isChecked(),true,'workout completion persists when switching layouts');
 assert.equal(await page.locator('#date').textContent(),selectedDate);assert.ok(await noOverflow());
 // A fresh landscape visit must select desktop directly, without a portrait-first render.
 await page.setViewportSize({width:844,height:390});await page.reload();await workspace.waitFor();assert.equal(await panel.evaluate(el=>el.open),true);assert.equal(await mama.isChecked(),true);
 assert.deepEqual(errors,[]);await page.close();console.log('PASS: phone rotation, compact landscape rail, split workspace, calendar and meals, narrow landscape fallback, portrait preferences, date and completion persistence.');
}
async function checkFocusedToday(browser){
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,timezoneId:'America/Chicago'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
 await page.clock.setFixedTime(new Date('2026-12-28T18:00:00Z'));
 await page.goto('file://'+path.join(demoDir,'demo.html')+'?focused=1');
 const focused=page.locator('.focusedChecklist'),essential=focused.locator('.essentialTasks'),group=label=>focused.locator('.simpleGroupHeading').filter({hasText:label}),row=id=>focused.locator('[data-habit-swipe="'+id+'"]');
 const open=async label=>{const g=group(label);if(await g.getAttribute('aria-expanded')==='false')await g.click()};
 const waitSaved=()=>page.waitForFunction(()=>!busy&&!document.querySelector('#taskform'));
 await focused.waitFor();assert.match(await focused.locator('h2').innerText(),/Daily essentials.*0 of 6/s);
 assert.equal(await essential.locator('.habitSwipe').count(),6);
 assert.equal(await group('Other routines').getAttribute('aria-expanded'),'false');
 assert.deepEqual(await focused.locator('.simpleGroupHeading strong').allTextContents(),['Other routines']);
 assert.equal(await row('rest').count(),0);assert.equal(await row('chores').count(),0);
 assert.equal(await row('workout').locator('.checklistPersonNames').textContent(),'Mama, Daddy');
 assert.equal(await row('school').locator('[data-task-note="school"]').count(),2);
 assert.equal(await row('lesson').locator('[data-task-note="lesson"]').count(),1);
 // Fully completed essentials move into a folded section; partial individual check-offs stay visible.
 const mama=row('workout').locator('[data-participant="Mama"]'),daddy=row('workout').locator('[data-participant="Daddy"]');
 await mama.check();await page.waitForFunction(()=>!busy);assert.equal(await mama.isChecked(),true);assert.equal(await daddy.isChecked(),false);
 await daddy.click();await page.waitForFunction(()=>!busy&&!document.querySelector('.essentialTasks [data-habit-swipe="workout"]'));
 assert.match(await focused.locator('h2').innerText(),/1 of 6/);assert.equal(await group('Completed').getAttribute('aria-expanded'),'false');
 await open('Completed');assert.equal(await mama.isChecked(),true);assert.equal(await daddy.isChecked(),true);
 await daddy.click();await page.waitForFunction(()=>!busy&&document.querySelector('.essentialTasks [data-habit-swipe="workout"]'));assert.equal(await mama.isChecked(),true);assert.equal(await daddy.isChecked(),false);
 assert.match(await focused.locator('h2').innerText(),/0 of 6/);
 // Schedule references have no completion controls and do not count as incomplete.
 await open('Other routines');assert.equal(await row('rest').locator('input[type="checkbox"]').count(),0);assert.match(await row('rest').innerText(),/Routine only/);
 assert.equal(await page.evaluate(()=>trackingMode(habits.find(h=>h.id==='rest'))),'routine');
 const familyBefore=await page.evaluate(()=>checklistPersonStats().find(p=>p.name==='Family').total);
 await row('shared').locator('[data-edit-id]').click();
 assert.equal(await page.locator('#taskTrackingMode').inputValue(),'tracked');
 await page.locator('#taskTrackingMode').selectOption('routine');await page.locator('input[name="taskScope"][value="all"]').check();
 await page.locator('#taskform [type="submit"]').click();await waitSaved();
 const state=await page.evaluate(()=>({h:habits.find(h=>h.id==='shared'),today:trackingMode(habits.find(h=>h.id==='shared')),prior:trackingModeForDate(habits.find(h=>h.id==='shared'),'2026-12-27')}));
 assert.equal(state.h.date_overrides._tracking_modes['2026-12-28'],'routine');assert.equal(state.today,'routine');assert.equal(state.prior,'tracked');
 assert.equal(await page.evaluate(()=>checklistPersonStats().find(p=>p.name==='Family').total),familyBefore-1);
 await open('Other routines');assert.equal(await row('shared').locator('input[type="checkbox"]').count(),0);
 // A single-date promotion overrides the default without changing future reminders.
 await open('Other routines');await row('bedtime').locator('[data-edit-id]').click();assert.equal(await page.locator('#taskTrackingMode').inputValue(),'routine');
 await page.locator('#taskTrackingMode').selectOption('essential');await page.locator('#taskform [type="submit"]').click();await waitSaved();
 assert.equal(await essential.locator('[data-habit-swipe="bedtime"]').count(),1);assert.match(await focused.locator('h2').innerText(),/0 of 7/);
 assert.equal(await page.evaluate(()=>trackingModeForDate(habits.find(h=>h.id==='bedtime'),'2026-12-29')),'routine');
 await page.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async value=>window.exported=value}});exportDialog()});
 await page.locator('#exportCopy').click();assert.match(await page.evaluate(()=>window.exported),/• Unload dishwasher \(routine only\)/);
 await page.locator('#exportIncomplete').check();await page.locator('#exportCopy').click();assert.doesNotMatch(await page.evaluate(()=>window.exported),/Unload dishwasher|Rest hour/);await page.locator('#exportClose').click();
 // User's one-date placement and tracked completion persist, across reload and rotation.
 await page.reload();await focused.waitFor();assert.match(await focused.locator('h2').innerText(),/0 of 7/);assert.equal(await mama.isChecked(),true);
 await page.setViewportSize({width:844,height:390});await page.locator('.todayWorkspace').waitFor();assert.equal(await focused.locator('.essentialTasks .habitSwipe').count(),7);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 await page.setViewportSize({width:390,height:844});await page.locator('.todayWorkspace').waitFor({state:'detached'});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 await page.evaluate(()=>{savePrefs({previousToday:true});render()});assert.equal(await focused.count(),0);
 assert.equal(await page.locator('.basicChecklist .simpleGroupHeading').count(),0,'expanded checklist has no time-of-day groups');assert.equal(await page.locator('[data-habit-swipe="bedtime"]').count(),1);assert.equal(await page.locator('[data-habit-swipe="shared"] input[type="checkbox"]').count(),0);
 assert.deepEqual(errors,[]);await page.close();console.log('PASS: focused essentials, collapsed routines and completed check-offs, recurring and single-date tracking modes, historical counts, filtered export, reload and rotation.');
}
async function checkAuth(browser){
 const page=await browser.newPage({viewport:{width:375,height:812},isMobile:true,hasTouch:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
 await page.goto('file://'+path.join(demoDir,'auth.html'));await page.locator('[data-auth-screen="signin"]').waitFor();
 assert.equal(await page.locator('#nav').isVisible(),false);
 assert.equal(await page.locator('#email').getAttribute('autocomplete'),'username');
 assert.equal(await page.locator('#password').getAttribute('autocomplete'),'current-password');
 assert.equal(await page.locator('#display').count(),0,'sign-in must not request a display name');
 assert.ok(await page.locator('.authCard').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'auth card must fit mobile width');
 await page.locator('#email').fill('parent@example.test');await page.locator('#showAuthHint').click();assert.match(await page.locator('#authHintDisplay').innerText(),/No hint/);
 await page.locator('#password').fill('wrong-password');await page.locator('#togglePassword').click();assert.equal(await page.locator('#password').getAttribute('type'),'text');
 await page.locator('#togglePassword').click();assert.equal(await page.locator('#password').getAttribute('type'),'password');
 await page.locator('#authSubmit').click();await page.locator('#authNotice').filter({hasText:'Invalid login credentials'}).waitFor();
 await page.locator('[data-auth-mode="signup"]').click();assert.equal(await page.locator('#email').inputValue(),'parent@example.test');
 await page.locator('#display').fill('Parent');await page.locator('#password').fill('temporary-demo-password');await page.locator('#confirmPassword').fill('does-not-match');
 await page.locator('#authSubmit').click();assert.match(await page.locator('#authNotice').innerText(),/do not match/);
 await page.locator('#confirmPassword').fill('temporary-demo-password');await page.locator('#signupHint').fill('temporary-demo-password');
 await page.locator('#authSubmit').click();assert.match(await page.locator('#authNotice').innerText(),/does not include your password/);
 await page.locator('#signupHint').fill('Check my password manager');await page.locator('#authSubmit').click();
 await page.locator('[data-auth-screen="signin"]').waitFor();assert.match(await page.locator('#authNotice').innerText(),/confirm your account/);
 const signup=await page.evaluate(()=>authCalls.find(c=>c.method==='signup').payload);
 assert.equal(signup.options.data.display_name,'Parent');assert.equal(JSON.stringify(signup).includes('Check my password manager'),false);
 await page.locator('#showAuthHint').click();assert.equal(await page.locator('#authHintDisplay').innerText(),'Check my password manager');
 await page.locator('#email').fill('another@example.test');assert.equal(await page.locator('#authHintDisplay').isVisible(),false);
 await page.locator('#showAuthHint').click();assert.match(await page.locator('#authHintDisplay').innerText(),/No hint/);
 await page.locator('#email').fill('parent@example.test');await page.locator('[data-auth-mode="forgot"]').click();
 assert.equal(await page.locator('#password').count(),0);assert.equal(await page.locator('#email').inputValue(),'parent@example.test');await page.locator('#authSubmit').click();
 await page.locator('#authNotice').filter({hasText:'If an account exists'}).waitFor();
 const reset=await page.evaluate(()=>authCalls.find(c=>c.method==='reset'));assert.equal(reset.email,'parent@example.test');assert.match(reset.options.redirectTo,/auth\.html$/);
 await page.locator('[data-auth-mode="signin"]').click();await page.locator('#password').fill('temporary-demo-password');await page.locator('#authSubmit').click();
 await page.locator('#accountHintArea').waitFor();await page.locator('.accountHint summary').click();
 assert.equal(await page.locator('#accountHint').inputValue(),'Check my password manager');
 await page.locator('#accountHint').fill('My private device reminder');await page.locator('#accountHintForm button[type="submit"]').click();assert.match(await page.locator('#accountHintNotice').innerText(),/saved/);
 await page.locator('#removeAccountHint').click();assert.match(await page.locator('#accountHintNotice').innerText(),/removed/);
 // A recovery event may arrive while already signed in; it must supersede the household screen.
 await page.evaluate(()=>emitAuth('PASSWORD_RECOVERY',demoSession));await page.locator('[data-auth-screen="recover"]').waitFor();
 assert.equal(await page.locator('#nav').isVisible(),false);assert.equal(await page.locator('#password').getAttribute('autocomplete'),'new-password');
 await page.locator('#password').fill('updated-demo-password');await page.locator('#confirmPassword').fill('updated-demo-password');await page.locator('#authSubmit').click();
 await page.locator('[data-auth-screen="signin"]').waitFor();assert.match(await page.locator('#authNotice').innerText(),/Password updated/);
 assert.equal(await page.evaluate(()=>authCalls.find(c=>c.method==='update').payload.password),'updated-demo-password');
 assert.equal(await page.evaluate(()=>authCalls.find(c=>c.method==='signout').options.scope),'local');
 await page.locator('#email').fill('parent@example.test');await page.locator('#showAuthHint').click();assert.match(await page.locator('#authHintDisplay').innerText(),/No hint/);
 assert.deepEqual(errors,[]);await page.close();console.log('PASS: mobile authentication, account creation and confirmation, password visibility and validation, local-only hints with edit/remove, password reset request and recovery session.');
}

(async()=>{
 const browser=await chromium.launch({args:['--no-sandbox']});
 try{
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,timezoneId:'America/Chicago'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
 await page.clock.setFixedTime(new Date('2026-12-21T18:00:00Z'));
 await page.goto('file://'+path.join(demoDir,'demo.html'));await page.locator('#todayProgressDisclosure').waitFor();
 const panel=page.locator('#todayProgressDisclosure'),today=page.locator('#now'),school=(name)=>page.locator('[data-task-note="school"][data-task-person="'+name+'"]'),activity=page.locator('[data-task-note="activity"]'),other=page.locator('[data-task-note="other"]'),workout=page.locator('[data-task-note="workout"][data-task-person="Daddy"]');
 const waitSaved=()=>page.waitForFunction(()=>!busy&&!document.querySelector('#workoutForm'));
 const log=async(b,value)=>{await b.click();await page.locator('#workoutText').fill(value);await page.locator('#workoutForm button[type="submit"]').click();await waitSaved();};
 assert.equal(await panel.evaluate(el=>el.open),false);
 
 // Traditional list: shared and assigned tasks each have a single accessible circular check;
 // a one-person individual task does too, while a multi-person task retains separate checks.
 const sharedRow=page.locator('[data-habit-swipe="shared"]'),assignedRow=page.locator('[data-habit-swipe="assigned"]');
 const shared=sharedRow.locator('input[data-check="shared"]'),assigned=assignedRow.locator('input[data-check="assigned"]');
 assert.equal(await shared.count(),1);assert.equal(await assigned.count(),1);
 assert.match(await sharedRow.locator('.checklistTitle').innerText(),/^Unload dishwasher$/);
 assert.match(await assignedRow.locator('.checklistTitle').innerText(),/Prepare dinner.*Mama, Daddy/s);
 assert.equal(await page.locator('[data-habit-swipe="activity"] .checklistMainLabel input[data-person-check]').count(),1);
 const schoolNames=page.locator('[data-habit-swipe="school"] .checklistPersonNames');
 assert.equal(await schoolNames.locator('input[data-person-check]').count(),2);
 assert.equal(await schoolNames.textContent(),'Eli, Nora');
 assert.equal(await schoolNames.locator('.checklistComma').count(),1);
 assert.equal(await shared.evaluate(el=>getComputedStyle(el).borderRadius),'50%');
 assert.ok(await page.locator('.basicChecklist').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'checklist must fit mobile width');
 await shared.check();await page.waitForFunction(()=>!busy);assert.equal(await shared.isChecked(),true);
 await assigned.check();await page.waitForFunction(()=>!busy);assert.equal(await assigned.isChecked(),true);
 await shared.uncheck();await page.waitForFunction(()=>!busy);assert.equal(await shared.isChecked(),false);
 assert.equal(await school('Eli').innerText(),'Reading practice');assert.equal(await school('Nora').innerText(),'+ Log school');
 assert.equal(await activity.innerText(),'+ Log details');assert.equal(await other.innerText(),'+ Log details');assert.equal(await page.locator('[data-task-note="parent"]').count(),0);
 await log(school('Nora'),'Math lesson; phonics');assert.equal(await school('Nora').innerText(),'Math lesson; phonics');assert.equal(await school('Eli').innerText(),'Reading practice');
 await log(activity,'Practiced piano');assert.equal(await activity.innerText(),'Practiced piano');
 await log(other,'Painted a watercolor');assert.equal(await other.innerText(),'Painted a watercolor');
 await page.locator('[data-person-check="school"][data-participant="Nora"]').check();await page.waitForFunction(()=>!busy);assert.equal(await page.locator('[data-person-check="school"][data-participant="Nora"]').isChecked(),true);assert.equal(await page.locator('[data-person-check="school"][data-participant="Eli"]').isChecked(),false);
 assert.equal(await workout.innerText(),'3-mile run');await log(workout,'4-mile run');assert.equal(await workout.innerText(),'4-mile run');
 const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('fixture:habits')));
 assert.equal(stored.find(h=>h.id==='school').date_overrides['2026-12-21'].title,'School and learning');
 assert.equal(stored.find(h=>h.id==='school').date_overrides['2026-12-21'].activity_notes.Nora,'Math lesson; phonics');
 assert.equal(stored.find(h=>h.id==='workout').date_overrides['2026-12-21'].workout_notes.Daddy,'4-mile run');
 await page.locator('#prev').click();assert.equal(await school('Nora').innerText(),'+ Log school');await log(school('Nora'),'Yesterday: spelling');
 await today.click();assert.equal(await school('Nora').innerText(),'Math lesson; phonics');
 await page.locator('#prev').click();assert.equal(await school('Nora').innerText(),'Yesterday: spelling');
 await today.click();
 await page.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async value=>window.exported=value}});exportDialog()});
 await page.locator('#exportCopy').click();const exported=await page.evaluate(()=>window.exported);assert.doesNotMatch(exported,/^(Morning|Daytime|Evening|Workouts|Chores)$/m);assert.match(exported,/School and learning — Nora · Math lesson; phonics/);assert.match(exported,/School and learning — Eli · Reading practice/);assert.match(exported,/Music lesson — Nora · Practiced piano/);assert.match(exported,/Workout and shower — Daddy · 4-mile run/);
 await page.locator('#exportClose').click();
 await panel.locator('summary').click();assert.equal(await panel.evaluate(el=>el.open),true);
 await page.locator('[data-progress-person="Nora"]').click();assert.equal(await panel.evaluate(el=>el.open),true);assert.match(await panel.locator('summary').innerText(),/Nora/);
 // Filtering limits visible tasks, never the assigned people within a visible task.
 
 assert.equal(await schoolNames.textContent(),'Eli, Nora');
 assert.equal(await schoolNames.locator('input[data-person-check]').count(),2);
 assert.equal(await page.locator('[data-habit-swipe="school"] .checklistComplete').count(),0,'a multi-person item is unfinished until everyone has checked off');
 assert.equal(await page.locator('[data-habit-swipe="other"]').count(),0,'Eli-only task remains filtered out');
 assert.equal(await school('Eli').innerText(),'Reading practice');
 await page.reload();await panel.waitFor();assert.equal(await panel.evaluate(el=>el.open),false);assert.match(await panel.locator('summary').innerText(),/Nora/);
 assert.equal(await schoolNames.textContent(),'Eli, Nora');
 await panel.locator('summary').click();await page.locator('#clearProgressFilter').click();
 await page.locator('[data-progress-person="Mama"]').click();
 const workoutNames=page.locator('[data-habit-swipe="workout"] .checklistPersonNames');
 assert.equal(await workoutNames.textContent(),'Mama, Daddy');
 assert.equal(await workoutNames.locator('input[data-person-check]').count(),2);
 assert.equal(await workout.innerText(),'4-mile run');
 await workoutNames.locator('[data-participant="Daddy"]').check();await page.waitForFunction(()=>!busy);
 assert.equal(await workoutNames.locator('[data-participant="Daddy"]').isChecked(),true);
 assert.equal(await workoutNames.locator('[data-participant="Mama"]').isChecked(),false);
 await workoutNames.locator('[data-participant="Daddy"]').uncheck();await page.waitForFunction(()=>!busy);
 await page.locator('#clearProgressFilter').click();await panel.locator('summary').click();assert.equal(await panel.evaluate(el=>el.open),false);
 await page.evaluate(()=>{savePrefs({previousToday:true});render()});assert.equal(await panel.evaluate(el=>el.open),false);
 await page.evaluate(()=>{$('todayProgressDisclosure').open=true;render();$('todayProgressDisclosure').open=false;render()});assert.equal(await panel.evaluate(el=>el.open),false);
 assert.equal(await school('Nora').innerText(),'Math lesson; phonics');
 await log(school('Nora'),'');assert.equal(await school('Nora').innerText(),'+ Log school');assert.equal(await school('Eli').innerText(),'Reading practice');
 await page.locator('#undoButton').click();await page.waitForFunction(()=>!busy);assert.equal(await school('Nora').innerText(),'Math lesson; phonics');

 // Right-swipe reveals Delete, left-swipe reveals Edit; taps and scrolling remain safe.
 const client=await page.context().newCDPSession(page);
 const touchDrag=async(locator,dx,dy=0,offsetX=null)=>{
   await locator.evaluate(el=>el.scrollIntoView({block:'center'}));
   const box=await locator.boundingBox();assert.ok(box);
   const x=box.x+(offsetX??Math.min(22,box.width/2)),y=box.y+Math.min(12,box.height/2);
   await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
   for(const k of [.2,.45,.7,1]){await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+dx*k,y:y+dy*k}]});await page.waitForTimeout(12)}
   await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await page.waitForTimeout(220);
 };
 const swipeRow=id=>page.locator('[data-habit-swipe="'+id+'"]');
 const trash=id=>swipeRow(id).locator('.habitSwipeDelete'),editAction=id=>swipeRow(id).locator('.habitSwipeEdit');
 const schoolRow=swipeRow('school'),activityRow=swipeRow('activity');
 assert.equal(await trash('school').getAttribute('aria-hidden'),'true');
 const childCheck=page.locator('[data-person-check="school"][data-participant="Eli"]');
 await touchDrag(childCheck,105);
 assert.equal(await trash('school').getAttribute('aria-hidden'),'false');
 assert.equal(await childCheck.isChecked(),false,'swiping a checkbox must not check it');
 assert.equal(await page.locator('#workoutForm').count(),0);
 await touchDrag(schoolRow,-100,0,155);
 assert.equal(await trash('school').getAttribute('aria-hidden'),'true');
 await touchDrag(schoolRow,-85,0,155);
 assert.equal(await trash('school').getAttribute('aria-hidden'),'true','left swipe must never reveal delete');
 assert.equal(await editAction('school').getAttribute('aria-hidden'),'false');
 await editAction('school').tap();await page.locator('#taskform').waitFor();
 assert.equal(await page.locator('#tasktitle').inputValue(),'School and learning');
 await page.locator('#cancelTask').click();assert.equal(await editAction('school').getAttribute('aria-hidden'),'true');
 await touchDrag(schoolRow,-85,0,155);assert.equal(await editAction('school').getAttribute('aria-hidden'),'false');
 await touchDrag(schoolRow,100,0,120);assert.equal(await editAction('school').getAttribute('aria-hidden'),'true','right swipe dismisses an open Edit action');
 await touchDrag(schoolRow,-25,0,155);assert.equal(await editAction('school').getAttribute('aria-hidden'),'true','short left swipe must snap closed');
 await touchDrag(schoolRow,25);
 assert.equal(await trash('school').getAttribute('aria-hidden'),'true','short right swipe must snap closed');
 await touchDrag(schoolRow,20,-65);
 assert.equal(await trash('school').getAttribute('aria-hidden'),'true','diagonal scroll must not reveal delete');
 await touchDrag(schoolRow,4,-75);
 assert.equal(await trash('school').getAttribute('aria-hidden'),'true','vertical scrolling must not reveal delete');
 await touchDrag(schoolRow,105);assert.equal(await trash('school').getAttribute('aria-hidden'),'false');
 await page.locator('#siteTitle').tap();
 assert.equal(await trash('school').getAttribute('aria-hidden'),'true','tapping elsewhere closes the action');
 await touchDrag(schoolRow,-90,0,155);assert.equal(await editAction('school').getAttribute('aria-hidden'),'false');
 await touchDrag(activityRow,105);assert.equal(await editAction('school').getAttribute('aria-hidden'),'true');assert.equal(await trash('school').getAttribute('aria-hidden'),'true');assert.equal(await trash('activity').getAttribute('aria-hidden'),'false');
 await trash('activity').click();await page.locator('#actionDialog[open]').waitFor();assert.match(await page.locator('#actionTitle').innerText(),/this date/);
 await page.locator('#actionKeep').click();await page.locator('#actionDialog[open]').waitFor({state:'hidden'});assert.equal(await activityRow.count(),1);
 await touchDrag(activityRow,105);await trash('activity').click();await page.locator('#actionConfirm').click();
 await page.waitForFunction(()=>!busy&&!document.querySelector('[data-habit-swipe="activity"]'));
 let removed=await page.evaluate(()=>JSON.parse(localStorage.getItem('fixture:habits')).find(h=>h.id==='activity'));
 assert.equal(removed.active,true);assert.equal(removed.date_overrides['2026-12-21'].skip,true);assert.equal(removed.date_overrides['2026-12-21'].activity_notes.Nora,'Practiced piano');
 await page.locator('#undoButton').click();await page.waitForFunction(()=>!busy&&document.querySelector('[data-habit-swipe="activity"]'));
 assert.equal(await activity.innerText(),'Practiced piano');
 // Recurring lists have a different, explicit removal scope.
 await page.locator('[data-tab="Progress"]').click();await page.locator('[data-rhythm-section="Progress"]').click();
 const fold=page.locator('[data-compact-fold="daily:Daytime"]');
 if(await fold.count()&&!(await fold.evaluate(el=>el.open)))await fold.locator('summary').click();
 await swipeRow('school').waitFor();await touchDrag(swipeRow('school'),105);await trash('school').click();
 assert.match(await page.locator('#actionTitle').innerText(),/recurring habit/);await page.locator('#actionKeep').click();
 assert.deepEqual(errors,[]);
 await checkDesktop(browser);
 await checkLandscape(browser);
 await checkFocusedToday(browser);
 await checkAuth(browser);
 console.log('PASS: mobile Today default + legacy layout disclosure; filtering persists; child-specific school/activity/other task notes, independent completion, editing/clearing/undo, past dates, reload, exports, existing workout data; swipe right to delete, left to edit, swipe close, safe vertical scroll, single-date removal/undo and recurring scope; no page errors.');
 }finally{await browser.close();fs.rmSync(demoDir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exit(1)});
