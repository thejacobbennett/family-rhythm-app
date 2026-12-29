// Family Rhythms — Scriptable widget
// Run in Scriptable first to sign in. Widget parameter: All or assignment name.
const base='https://hadpgsczihdxplcvvffq.supabase.co';
const key='sb_publishable_-1wC6yXBf4iQdUvoDpHPYA_NFoX6Mo3';
const site='https://thejacobbennett.github.io/family-rhythm-app/';
const storage='family-rhythms-session-v2';
const green=new Color('#fffdf6'), muted=new Color('#e7ede1');
async function request(path,token,body){
 const r=new Request(base+path);r.headers={apikey:key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})};r.timeoutInterval=15;
 if(body){r.method='POST';r.body=JSON.stringify(body)}
 const data=await r.loadJSON();if(r.response.statusCode>=400)throw new Error('Request failed ('+r.response.statusCode+')');return data;
}
function save(s){Keychain.set(storage,JSON.stringify({access_token:s.access_token,refresh_token:s.refresh_token,expires_at:s.expires_at||Math.floor(Date.now()/1000)+s.expires_in}))}
async function session(){
 if(Keychain.contains(storage)){
  let s=JSON.parse(Keychain.get(storage));
  if(s.expires_at>Date.now()/1000+120)return s;
  try{s=await request('/auth/v1/token?grant_type=refresh_token',null,{refresh_token:s.refresh_token});save(s);return s}catch(e){if(config.runsInWidget)throw e;}
 }
 if(config.runsInWidget)throw new Error('Open Scriptable to sign in');
 const a=new Alert();a.title='Family Rhythms';a.message='Sign in with your existing account.';a.addTextField('Email');a.addSecureTextField('Password');a.addAction('Sign in');a.addCancelAction('Cancel');if(await a.presentAlert()===-1)throw new Error('Sign-in cancelled');
 const s=await request('/auth/v1/token?grant_type=password',null,{email:a.textFieldValue(0).trim(),password:a.textFieldValue(1)});save(s);return s;
}
const dayKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
// Shared tracking policy. Existing schedules and check-off records are never rewritten.
const TRACKING_START='2026-12-28';
const TRACKING_MODES=['essential','tracked','routine'];
function trackingModeForDate(h,day){
 const overrides=h.date_overrides||{},ex=h.frequency==='weekly'?{}:(overrides[day]||{});
 if(TRACKING_MODES.includes(ex._tracking_mode))return ex._tracking_mode;
 const timeline=overrides._tracking_modes||{};
 const date=Object.keys(timeline).filter(k=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&k<=day&&TRACKING_MODES.includes(timeline[k])).sort().pop();
 if(date)return timeline[date];
 if(day<TRACKING_START)return 'tracked';
 const a={...h,...ex},title=String(a.title||'').trim().toLowerCase();
 if(a.frequency==='weekly'||a.category==='Weekly')return 'tracked';
 if(overrides._only)return 'essential';
 if(a.category==='Workouts'||/\b(?:school(?:work)?|home\s?school(?:ing)?)\b/.test(title)||['morning chant, devotional and prayer','activity or lesson for girls','candlelit dinner and conversation','family dinner','family reading'].includes(title))return 'essential';
 if(['wake before kids','breakfast on the table','rest hour: yoto books, art or quiet play','dinner around 4:30–5:00','outside play after dinner','7:00 baths and books','7:45 girls bedtime','8:30 older child bedtime','plan tomorrow'].includes(title))return 'routine';
 return 'tracked';
}

function assignmentMembers(description){const s=description||'';if(s.startsWith('Assigned multiple: ')){try{const a=JSON.parse(s.slice(19));if(Array.isArray(a)&&a.length)return a}catch{}}return [s.startsWith('Assigned: ')?s.slice(10):'Family']}
function txt(w,s,size=13,bold=false,color=green){const t=w.addText(String(s));t.font=bold?Font.semiboldSystemFont(size):Font.systemFont(size);t.textColor=color;t.lineLimit=2;return t}
const photos=["9nKwGQkQr28","G4HMYhDnyz8","WXPOIguchy8","EZsi5-Jsmqk"],dayPhotos=["TCzcX-9QoTk","QCJRTBkVq4Y","R9tPheZuGnA","WvW6pITIJR4","EehAkYC1Mw0"];
async function scenic(w){
 const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',hourCycle:'h23'}).formatToParts(new Date());
 const n=k=>Number(parts.find(x=>x.type===k).value),hour=n('hour'),day=Math.floor(Date.UTC(n('year'),n('month')-1,n('day'))/86400000);
 const id=hour>=5&&hour<10?photos[0]:hour>=10&&hour<17?dayPhotos[day%dayPhotos.length]:hour>=17&&hour<20?photos[2]:photos[3];
 w.backgroundColor=new Color('#52694d');
 try{const fm=FileManager.local(),path=fm.joinPath(fm.cacheDirectory(),'rhythms-'+id+'.jpg');let img;if(fm.fileExists(path))img=fm.readImage(path);else{const req=new Request('https://unsplash.com/photos/'+id+'/download?force=true&w=800');req.timeoutInterval=8;img=await req.loadImage();fm.writeImage(path,img)}
 const ctx=new DrawContext();ctx.size=new Size(800,400);ctx.respectScreenScale=false;const scale=Math.max(800/img.size.width,400/img.size.height),iw=img.size.width*scale,ih=img.size.height*scale;ctx.drawImageInRect(img,new Rect((800-iw)/2,(400-ih)/2,iw,ih));ctx.setFillColor(new Color('#17251c',.67));ctx.fillRect(new Rect(0,0,800,400));w.backgroundImage=ctx.getImage()}catch(e){}
}
async function main(){
 const w=new ListWidget();await scenic(w);w.setPadding(10,12,10,3);w.url=site;w.refreshAfterDate=new Date(Date.now()+20*60000);
 txt(w,'Family Rhythms',15,true);w.addSpacer(5);
 try{
 if(!config.runsInWidget&&Keychain.contains(storage)){const a=new Alert();a.title='Family Rhythms';a.addAction('Preview widget');a.addDestructiveAction('Sign out');a.addCancelAction('Cancel');const choice=await a.presentAlert();if(choice===1){Keychain.remove(storage);return}if(choice===-1)return}
 const s=await session(),token=s.access_token;
 const user=await request('/auth/v1/user',token);
 const memberships=await request('/rest/v1/household_members?select=household_id&user_id=eq.'+encodeURIComponent(user.id)+'&limit=1',token);
 if(!memberships.length)throw new Error('Join a household in the website first');
 const hid=encodeURIComponent(memberships[0].household_id),now=new Date(),today=dayKey(now),tomorrow=new Date(now);tomorrow.setDate(now.getDate()+1);tomorrow.setHours(0,0,0,0);const start=new Date(now);start.setHours(0,0,0,0);
 const get=(table,query)=>request('/rest/v1/'+table+'?household_id=eq.'+hid+'&'+query,token);
 const [habits,completions,meals,events]=await Promise.all([
 get('habits','select=id,title,category,description,completion_type,tracking_since,frequency,days_of_week,date_overrides&active=eq.true&frequency=neq.weekly'),
 get('completions','select=habit_id,participant&completion_date=eq.'+today),
 get('meal_plans','select=title,meal_type,day_of_week&day_of_week=eq.'+now.getDay()),
 get('family_events','select=title,starts_at,all_day,completed&starts_at=gte.'+encodeURIComponent(start.toISOString())+'&starts_at=lt.'+encodeURIComponent(tomorrow.toISOString())+'&order=starts_at.asc')
 ]);
 const person=(args.widgetParameter||'All').trim()||'All';
 const due=habits.filter(h=>trackingModeForDate(h,today)==='essential'&&(!h.date_overrides?._only||h.date_overrides._only===today)&&(!h.date_overrides?._start||h.date_overrides._start<=today)&&!h.date_overrides?.[today]?.skip).map(h=>({...h,...h.date_overrides?.[today]})).filter(h=>(h.frequency==='daily'||(h.days_of_week||[]).includes(now.getDay()))&&(person==='All'||((h.completion_type||'Shared')==='Shared'?person==='Family':assignmentMembers(h.description).includes(person))));
 const checked=h=>{const cs=completions.filter(c=>c.habit_id===h.id),type=h.completion_type||'Shared';if(type==='Individual'&&(!h.tracking_since||today>=h.tracking_since)){const names=assignmentMembers(h.description).filter(n=>n!=='Family'&&(person==='All'||n===person));return names.length>0&&names.every(n=>cs.some(c=>c.participant===n))}return cs.some(c=>!c.participant||type==='Assigned'||type==='Individual')};
 const n=due.filter(checked).length,total=due.length;
 const dinner=meals.find(m=>m.meal_type==='Dinner:'+today)?.title||meals.find(m=>m.meal_type==='Dinner')?.title||'Not planned';
 const small=config.widgetFamily==='small',large=config.widgetFamily==='large'||config.widgetFamily==='extraLarge';
 const summary=small?w:w.addStack();if(!small){summary.layoutHorizontally();summary.topAlignContent()}
 const left=small?w:summary.addStack();if(!small){left.layoutVertically();left.size=new Size(large?180:145,0)}
 txt(left,person==='All'?'Daily essentials':person+'’s essentials',11,false,muted).lineLimit=1;
 txt(left,n+' of '+total,22,true).lineLimit=1;
 txt(left,'completed',11,false,muted).lineLimit=1;
 
 if(!small){summary.addSpacer(8);const right=summary.addStack();right.layoutVertically();right.setPadding(0,0,0,0);txt(right,'Appointments',13,true).lineLimit=1;
 const ordered=events.slice().sort((a,b)=>Number(b.all_day)-Number(a.all_day)||a.starts_at.localeCompare(b.starts_at));const limit=large?6:2;
 if(!ordered.length)txt(right,'Nothing scheduled',11,false,muted).lineLimit=1;
 for(const e of ordered.slice(0,limit)){right.addSpacer(3);const time=e.all_day?'All day':new Date(e.starts_at).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});txt(right,(e.completed?'✓ ':'')+time,10,false,muted).lineLimit=1;txt(right,e.title,13,true,e.completed?muted:green).lineLimit=2}
 if(ordered.length>limit)txt(right,'+'+(ordered.length-limit)+' more',9,false,muted).lineLimit=1;
 }else if(events.length){w.addSpacer(4);txt(w,events.length+' appointment'+(events.length===1?'':'s')+' today',10,false,muted).lineLimit=1;}
 w.addSpacer(3);const mealRow=w.addStack();mealRow.layoutHorizontally();mealRow.centerAlignContent();txt(mealRow,'Dinner: ',10,false,muted);const mealText=txt(mealRow,dinner,13,true);mealText.lineLimit=2;mealText.minimumScaleFactor=0.75;
 w.addSpacer(3);txt(w,'Updated '+now.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}),10,false,muted);
 }catch(e){txt(w,'Unable to load',16,true);txt(w,config.runsInWidget?'Run script to reconnect.':String(e.message||e),12,false,muted)}
 if(config.runsInWidget)Script.setWidget(w);else await w.presentMedium();
}
await main();Script.complete();
