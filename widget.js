// Family Rhythms — Scriptable widget
// Run in Scriptable first to sign in. Widget parameter: All or assignment name.
const base='https://hadpgsczihdxplcvvffq.supabase.co';
const key='sb_publishable_-1wC6yXBf4iQdUvoDpHPYA_NFoX6Mo3';
const site='https://thejacobbennett.github.io/family-rhythm-v2/';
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
 const w=new ListWidget();await scenic(w);w.setPadding(13,15,13,15);w.url=site;w.refreshAfterDate=new Date(Date.now()+20*60000);
 txt(w,'Family Rhythms',15,true);w.addSpacer(6);
 try{
 if(!config.runsInWidget&&Keychain.contains(storage)){const a=new Alert();a.title='Family Rhythms';a.addAction('Preview widget');a.addDestructiveAction('Sign out');a.addCancelAction('Cancel');const choice=await a.presentAlert();if(choice===1){Keychain.remove(storage);return}if(choice===-1)return}
 const s=await session(),token=s.access_token;
 const user=await request('/auth/v1/user',token);
 const memberships=await request('/rest/v1/household_members?select=household_id&user_id=eq.'+encodeURIComponent(user.id)+'&limit=1',token);
 if(!memberships.length)throw new Error('Join a household in the website first');
 const hid=encodeURIComponent(memberships[0].household_id),now=new Date(),today=dayKey(now),tomorrow=new Date(now);tomorrow.setDate(now.getDate()+1);
 const get=(table,query)=>request('/rest/v1/'+table+'?household_id=eq.'+hid+'&'+query,token);
 const [habits,completions,meals,events]=await Promise.all([
 get('habits','select=id,description,frequency,days_of_week&active=eq.true&frequency=neq.weekly'),
 get('completions','select=habit_id&completion_date=eq.'+today),
 get('meal_plans','select=title,meal_type,day_of_week&day_of_week=eq.'+now.getDay()),
 get('family_events','select=title,starts_at,all_day&starts_at=gte.'+encodeURIComponent(now.toISOString())+'&order=starts_at.asc&limit=1')
 ]);
 const person=(args.widgetParameter||'All').trim()||'All';
 const due=habits.filter(h=>(h.frequency==='daily'||(h.days_of_week||[]).includes(now.getDay()))&&(person==='All'||(h.description?.startsWith('Assigned: ')?h.description.slice(10):'Family')===person));
 const done=new Set(completions.map(c=>c.habit_id));const n=due.filter(h=>done.has(h.id)).length;
 const dinner=meals.find(m=>m.meal_type==='Dinner:'+today)?.title||meals.find(m=>m.meal_type==='Dinner')?.title||'Not planned';
 txt(w,person==='All'?'Today’s rhythms':person+'’s rhythms',12,false,muted);
 txt(w,n+' of '+due.length+' accomplished',22,true);w.addSpacer(6);
 txt(w,'Tonight’s dinner',11,false,muted);txt(w,dinner,15,true);
 if(config.widgetFamily!=='small'&&events.length){w.addSpacer(5);const e=events[0];txt(w,'Next: '+e.title+' · '+new Date(e.starts_at).toLocaleDateString(),11,false,muted)}
 w.addSpacer();txt(w,'Updated '+now.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}),10,false,muted);
 }catch(e){txt(w,'Unable to load',16,true);txt(w,config.runsInWidget?'Run script to reconnect.':String(e.message||e),12,false,muted)}
 if(config.runsInWidget)Script.setWidget(w);else await w.presentMedium();
}
await main();Script.complete();
