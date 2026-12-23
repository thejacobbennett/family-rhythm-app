document.addEventListener('DOMContentLoaded',()=>{
 user={id:'demo-user',user_metadata:{display_name:'Alex'}}; hid='demo-household'; owner=true;
 siteTitle='Smith Family Rhythms'; householdPeople=['Mama','Daddy','Eli','Nora']; profileNames={'demo-user':'Alex'};
 d=new Date();
 const item=(id,title,category,members,kind='Shared',order=0)=>({id,title,category,description:members.length>1?'Assigned multiple: '+JSON.stringify(members):members[0]==='Family'?'':'Assigned: '+members[0],completion_type:kind,frequency:'daily',active:true,sort_order:order,days_of_week:[0,1,2,3,4,5,6],date_overrides:{},created_at:'2026-12-01T12:00:00Z'});
 habits=[
 item('h1','Read Scripture together','Morning',['Family'],'Shared',1),
 item('h2','Make breakfast','Morning',['Mama'],'Assigned',2),
 item('h3','Read and learn','Morning',['Family'],'Shared',3),
 item('h11','School and learning','Daytime',['Eli','Nora'],'Individual',1),
 item('h12','Music practice','Daytime',['Nora'],'Individual',2),
 item('h4','Eat fruits and vegetables','Daytime',['Mama','Daddy'],'Individual',3),
 item('h5','Play outside','Daytime',['Family'],'Shared',4),
 item('h6','Dance party or silly game','Evening',['Family'],'Shared',1),
 item('h7','Family read-aloud','Evening',['Family'],'Shared',2),
 item('h8','Intentional movement','Workouts',['Mama','Daddy'],'Individual',1),
 item('h9','Kitchen reset','Chores',['Daddy'],'Assigned',1),
 item('h10','Tidy living space','Chores',['Family'],'Shared',2)
 ];
 habits.find(h=>h.id==='h11').date_overrides[dateKey(d)]={activity_notes:{Eli:'Reading and math',Nora:'Phonics and handwriting'}};
 habits.find(h=>h.id==='h12').date_overrides[dateKey(d)]={activity_notes:{Nora:'Piano practice'}};
 habits.find(h=>h.id==='h8').date_overrides[dateKey(d)]={workout_notes:{Daddy:'3-mile run',Mama:'Strength training'}};
 identityLinks={h1:['faith'],h2:['nourishment'],h4:['nourishment'],h5:['outdoors','movement'],h6:['togetherness'],h7:['togetherness'],h8:['movement'],'event:e1':['togetherness']};
 const add=(id,daysAgo=0,person='')=>comps.push({id:'c'+comps.length,habit_id:id,completion_date:dateKey(shift(d,-daysAgo)),participant:person,completed_by:'demo-user'});
 ['h1','h2','h3','h5'].forEach(id=>add(id));add('h4',0,'Mama');add('h8',0,'Daddy');add('h11',0,'Eli');add('h12',0,'Nora');
 for(let j=1;j<=3;j++){['h1','h2','h5','h6','h7'].forEach(id=>add(id,j));add('h8',j,'Mama');add('h8',j,'Daddy');}
 const ev=(id,title,daysFrom,hour,category,completed=false)=>{const x=shift(d,daysFrom);x.setHours(hour,0,0,0);return {id,title,starts_at:x.toISOString(),ends_at:new Date(+x+3600000).toISOString(),category,description:'',family_assignments:['Family'],completed,all_day:false,recurrence:'none'}};
 events=[ev('e1','Library visit',0,10,'Family',true),ev('e2','Music lesson',0,16,'School'),ev('e3','Family walk',-2,16,'Family',true),ev('e4','Dentist',1,10,'Appointment'),ev('e5','Park afternoon',2,15,'Family'),ev('e6','Movie night',3,18,'Family'),ev('e7','Coffee with friends',-6,10,'Other'),ev('e8','School activity',-5,9,'School'),ev('e9','Family dinner',-4,18,'Family'),ev('e10','Outdoor adventure',9,10,'Family')];
 state.meals=['Lemon chicken & rice','Taco bowls','Roasted vegetable pasta','Turkey chili','Homemade pizza','Grilled salmon & greens','Slow cooker stew'];
 state.groceries=[{id:'g1',name:'Spinach',done:false},{id:'g2',name:'Sweet potatoes',done:false},{id:'g3',name:'Blueberries',done:true}];
 mealRows=[];
 reflectionUser=null; reflectionLoadedFor=''; hideApp(false); revealApp();status('');render();
});
