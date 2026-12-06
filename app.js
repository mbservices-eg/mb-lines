'use strict';
/* MB Lines — UI */
const IC={
 home:'<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 clients:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M17 4a4 4 0 0 1 0 8M22 21c0-3-2-5-4-5.5"/>',
 wifi:'<path d="M2 8.5a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M8.5 15.5a6 6 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1.2" fill="currentColor" stroke="none"/>',
 task:'<rect x="4" y="4" width="16" height="17" rx="3"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
 staff:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5"/>',
 set:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.4-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4a2 2 0 1 1 4 0 1.7 1.7 0 0 0 2.9 1.4l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11a2 2 0 1 1 0 4z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
 phone:'<path d="M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2 2 2 0 0 1 5 3z"/>',
 wa:'<path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.2-4.6A8.5 8.5 0 1 1 20.5 11.5z"/><path d="M9 9.2c0 3 2.4 5.4 5.4 5.4.6 0 1.1-.5 1.1-1.1l-.1-.7-1.9-.7-.7.8a4.4 4.4 0 0 1-1.8-1.8l.8-.7-.7-1.9-.7-.1c-.6 0-1.1.5-1.1 1.1z" fill="currentColor" stroke="none"/>',
 cam:'<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h1.8l1.2-2h6.9l1.2 2h1.9A2.5 2.5 0 0 1 21 8.5v9A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5z"/><circle cx="12" cy="13" r="3.6"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 dl:'<path d="M12 3v11m0 0l-4.2-4.2M12 14l4.2-4.2M4.5 18.5h15"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',
 out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
 edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
 card:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6 15h4"/>',
 router:'<rect x="3" y="12" width="18" height="8" rx="2"/><path d="M7 16h.01M10 16h.01M17 8a5 5 0 0 0-5-5M17 11a8 8 0 0 0-8-8"/>',
 check:'<path d="M4 12.5l5 5L20 6.5"/>',
 note:'<path d="M4 4h11l5 5v11H4z"/><path d="M15 4v5h5M8 13h8M8 17h5"/>',
 bolt:'<path d="M13 2L4 14h6l-1 8 9-12h-6z"/>',
 bell:'<path d="M18 9a6 6 0 1 0-12 0c0 5-2 6-2 6h16s-2-1-2-6"/><path d="M10.3 20a2 2 0 0 0 3.4 0"/>'
};
const ico=(k,cls='i')=>'<svg class="'+cls+'" viewBox="0 0 24 24" aria-hidden="true">'+(IC[k]||'')+'</svg>';
const logoSrc=()=>((S.set&&S.set.logo)||'logo.svg');

/* ---------- cancellation pipeline (نزل العرض ← انتظار الإلغاء ← انتظار كود الإلغاء ← تم الإلغاء) ---------- */
const CSTEPS=[['offer','نزل العرض'],['we_wait','في انتظار الإلغاء'],['code_wait','في انتظار كود الإلغاء'],['done','تم الإلغاء']];
const CSTAGEK={offer:'cancel_offer',we_wait:'cancel_wait',code_wait:'cancel_code',done:'cancel_done'};
const CXSHORT=['نزل العرض','انتظار الإلغاء','انتظار الكود','تم الإلغاء'];
const CXB=['b-cx1','b-cx2','b-cx3','b-cx4'];
function cstageOf(c){
 const d=(c&&c.data)||{},st=d.cancel||{};
 let idx=-1;CSTEPS.forEach((s,i)=>{if(st[s[0]])idx=i});
 if(idx<0&&d.weCancel===true)idx=3; /* عميل كان متسجل قبل كده إنه اتلغى من وى */
 return idx;
}
function cxChip(c){const i=cstageOf(c);return i<0?'':'<span class="badge '+CXB[i]+'">'+CXSHORT[i]+'</span>'}
function cancelBlock(c){
 const d=c.data||{},st=d.cancel||{},cur=cstageOf(c),legacy=cur>=0&&!Object.keys(st).length;
 const steps=CSTEPS.map((s,i)=>{
  const k=s[0],rec=st[k]||(legacy&&i===3?{at:null,by:null}:null),on=!!rec||i<=cur;
  const cls=i===cur?(i===CSTEPS.length-1?'fin':'cur'):(on?'done':'');
  const stamp=on?(rec&&rec.at?E(staffName(rec.by))+' · '+fmtTs(rec.at):(legacy?'مسجل قبل كده':'')):'';
  return `<button class="pstep ${cls}" data-act="cstep" data-id="${c.id}" data-v="${k}">
   <span class="pdot">${on?ico('check'):(i+1)}</span>
   <span class="pbody"><b>${s[1]}</b>${stamp?`<small>${stamp}</small>`:''}</span></button>`}).join('');
 return `<div class="card"><div class="row sp"><h3 style="margin:0">إلغاء الخط من الشركة</h3>${cur<0?'<span class="sm muted">لسه ما بدأش</span>':'<span class="badge '+CXB[cur]+'">'+CXSHORT[cur]+'</span>'}</div>
  <div class="pipe">${steps}</div>
  <p class="sm muted" style="margin:10px 0 0">دوس على المرحلة اللي وصلها العميل — هتتسجل باسمك ووقتها. دوس على مرحلة مسجّلة تشيلها هي واللي بعدها.</p></div>`;
}

/* ---------- activity feed / notifications ---------- */
function updLine(u){const l=UPDK[u&&u.kind]||'';const t=String((u&&u.text)||'').trim();return t?l+' — '+t:l}
function notifItems(limit){
 const out=[];
 for(const u of S.upds.values()){const d=u.data;if(!d||!d.clientId)continue;out.push({at:+d.at||0,by:d.by,clientId:d.clientId,kind:d.kind,text:d.text||''})}
 for(const p of S.pays.values()){const d=p.data;if(!d||!d.clientId)continue;out.push({at:+d.at||0,by:d.by,clientId:d.clientId,kind:'pay',text:(d.item||'دفعة')+' '+(+d.amount||0).toLocaleString('en-US')+' ج'})}
 for(const c of S.clients.values()){const d=c.data;if(!d||!d.createdAt)continue;out.push({at:+d.createdAt,by:c.owner,clientId:c.id,kind:'newclient',text:''})}
 out.sort((a,b)=>b.at-a.at);
 return limit>0?out.slice(0,limit):out;
}
function notifUnread(){const me=S.user?S.user.id:null,seen=S.notifSeen||0;return notifItems(0).filter(i=>i.at>seen&&i.by!==me).length}
function paintBell(){const el=$('#nbadge');if(!el)return;const n=notifUnread();
 if(n>0){el.textContent=n>99?'99+':String(n);el.hidden=false}else{el.hidden=true}}
function markNotifRead(){S.notifSeen=Date.now();metaSet('notif:'+(S.user?S.user.id:'local'),S.notifSeen).catch(()=>{});paintBell()}
function notifSheet(){
 const me=S.user?S.user.id:null,seen=S.notifSeen||0;
 const items=notifItems(80).map(i=>({...i,unread:i.at>seen&&i.by!==me}));
 const nic=k=>k==='pay'?'card':k==='newclient'?'clients':k==='edit'?'edit':(k&&k.indexOf('cancel_')===0)?'clock':'note';
 sheet(`<h2><span>الإشعارات</span><button class="x" data-act="close">✕</button></h2>
  ${items.length?`<div class="nfeed">${items.map(i=>{const c=S.clients.get(i.clientId);return `<div class="nrow ${i.unread?'new':''}" data-act="client" data-id="${i.clientId}">
   <div class="uic">${ico(nic(i.kind))}</div>
   <div style="flex:1;min-width:0"><b>${E(c?c.data.name:'عميل محذوف')}</b><span>${E(updLine(i))}</span><small>${E(staffName(i.by))} · ${fmtTs(i.at)}</small></div>
   ${i.unread?'<i class="ndot"></i>':''}</div>`}).join('')}</div>`:'<div class="empty">مفيش إشعارات لسه</div>'}
  <p class="sm muted" style="margin:10px 0 0">الإشعارات بتتجمع من أي تحديث أو دفعة أو تعديل على أي عميل، من أي حساب. دوس على الإشعار يفتح ملف العميل.</p>`);
 markNotifRead();
}

function toast(m){const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
function sheet(html){closeSheet();const d=document.createElement('div');d.className='ov';d.id='ovl';d.innerHTML='<div class="sh">'+html+'</div>';d.addEventListener('mousedown',e=>{if(e.target===d)closeSheet()});document.body.appendChild(d);return d}
function closeSheet(){const o=$('#ovl');if(o)o.remove();if(S.dirtyRender){S.dirtyRender=false;render()}}
const hasSheet=()=>!!$('#ovl');
function onDataChanged(){if(hasSheet()){S.dirtyRender=true}else render()}

/* ---------- boot ---------- */
async function boot(){
 if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{try{r.update()}catch(e){}}).catch(()=>{});
 if(location.hash.indexOf('#demo')===0){
  S.mode='local';S.user={id:'local',email:'',name:'باسم',username:'basem',role:'admin',approved:true};
  DB=await openDB('mbl-demo');await loadAll();
  if(!S.clients.size)await seedDemo();
  S.profiles=[{id:'p1',name:'باسم وجيه',email:'basem',role:'admin',approved:true},{id:'p2',name:'شهد',email:'shahd',role:'staff',approved:true}];
  const r=location.hash.split('/');
  if(r[1]){S.view=r[1];if(r[2])S.curClient=r[2]}
  startApp();return}
 const sess=CFG.cloud?getSession():null;
 if(sess){S.mode='cloud';DB=await openDB('mbl-'+sess.user.id);
  const prof=await metaGet('profile')||{};
  S.user={...sess.user,role:sess.user.email===CFG.admin?'admin':(prof.role||'staff'),approved:sess.user.email===CFG.admin?true:!!prof.approved,name:prof.name||sess.user.name||'',username:prof.username||''};
  await loadAll();
  if(!S.user.approved){await checkProfile()}
  if(!S.user.approved){showWait();return}
  startApp();checkProfile().then(sync);return}
 if(localStorage.getItem('mbl_local')){
  S.mode='local';S.user={id:'local',email:'',name:'على هذا الجهاز',role:'admin',approved:true};
  DB=await openDB('mbl-local');await loadAll();startApp();return}
 showLogin('');
}
async function checkProfile(){
 try{const u=S.user;let pr=await api('/rest/v1/ln_profiles?id=eq.'+u.id+'&select=*');let p=pr&&pr[0];
  if(!p){const isA=u.email===CFG.admin;p={id:u.id,email:u.email,name:u.name||(u.email||'').split('@')[0],username:'',role:isA?'admin':'staff',approved:isA};
   try{await api('/rest/v1/ln_profiles',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify(p)})}catch(e){}}
  S.user.role=p.role;S.user.approved=!!p.approved;S.user.name=p.name||S.user.name;S.user.username=p.username||'';
  await metaSet('profile',{role:p.role,approved:!!p.approved,name:p.name,username:p.username||''});
  if(!p.approved){showWait()}else if(!$('.shell')){boot()}
 }catch(e){console.warn('profile',e);if(!S.user.approved&&!$('.shell'))showWait('تعذر الاتصال. جرّب تحديث الصفحة.')}}
function showWait(msg){
 $('#app').innerHTML='<div class="login"><div class="box"><img src="'+logoSrc()+'" alt=""><h1>MB Lines</h1><p>'+E(msg||'حسابك في انتظار موافقة المدير. بعد الموافقة اضغط تحديث.')+'</p><button class="btn" style="width:100%" id="wR">تحديث</button><button class="btn ghost" style="width:100%;margin-top:8px" data-act="logout">خروج</button></div></div>';
 $('#wR').onclick=()=>checkProfile();
}
async function resolveLogin(v){v=String(v||'').trim();if(!v||v.includes('@'))return v.toLowerCase();
 try{const r=await fetch(CFG.url+'/rest/v1/rpc/ln_login_email',{method:'POST',headers:{apikey:CFG.key,'Content-Type':'application/json'},body:JSON.stringify({p_user:v})});if(!r.ok)return '';const j=await r.json();return typeof j==='string'?j.toLowerCase():''}catch(e){return ''}}
function contactPhone(){return String((S.cfg&&S.cfg.phone)||'01286500130').trim()}
function contactHTML(){
 const ph=contactPhone();if(!ph)return '';
 return `<div class="contact"><a class="btn ok sm" href="https://wa.me/${E(waNum(ph))}" target="_blank" rel="noopener">${ico('wa')} واتساب ${E(ph)}</a><a class="btn ghost sm" href="tel:${E(ph)}">${ico('phone')} اتصال</a></div>`;
}
function showLogin(err){
 $('#app').innerHTML=`<div class="login"><div class="box"><img src="${logoSrc()}" alt=""><h1>MB Lines</h1><p>خطوط الإنترنت — العملاء والمهام<br>${E((S.set&&S.set.center)||'مركز إم بي للخدمات الإلكترونية')}</p>
 <label class="f"><span>البريد الإلكتروني أو اسم الدخول</span><input type="text" id="lEmail" autocomplete="username" dir="ltr" placeholder="you@example.com"></label>
 <label class="f"><span>كلمة المرور</span><input type="password" id="lPass" autocomplete="current-password" dir="ltr"></label>
 <div class="err" id="lErr">${E(err||'')}</div>
 <button class="btn" style="width:100%" id="lGo">دخول</button>
 <button class="btn ghost" style="width:100%;margin-top:8px" id="lLocal">متابعة على هذا الجهاز فقط (بدون حساب)</button>
 ${contactHTML()}
 <p class="sm muted" style="margin-top:12px">بياناتك خاصة: لا يراها إلا الحسابات المصرّح لها من المدير.</p></div></div>`;
 $('#lLocal').onclick=()=>{localStorage.setItem('mbl_local','1');boot()};
 const go=async()=>{const em=$('#lEmail').value.trim(),pw=$('#lPass').value,er=$('#lErr');er.textContent='';
  if(!em||!pw){er.textContent='اكتب البريد وكلمة المرور';return}
  $('#lGo').disabled=true;
  try{const rl=await resolveLogin(em);if(!rl){er.textContent='البريد أو اسم الدخول غير صحيح';$('#lGo').disabled=false;return}
   const j=await authCall('token?grant_type=password',{email:rl,password:pw});
   setSession(mkSession(j));localStorage.removeItem('mbl_local');boot()}
  catch(e){er.textContent=/Invalid login/i.test(e.message)?'البيانات غير صحيحة':(navigator.onLine?e.message:'لا يوجد اتصال بالإنترنت');$('#lGo').disabled=false}};
 $('#lGo').onclick=go;$('#lPass').onkeydown=e=>{if(e.key==='Enter')go()};$('#lEmail').focus();
}
function logout(){
 if(!confirm('تسجيل الخروج؟ البيانات المحفوظة على الجهاز هتفضل موجودة.'))return;
 try{setSession(null);localStorage.removeItem('mbl_local')}catch(e){}
 closeSheet();S.mode='guest';S.user=null;S.clients.clear();S.tasks.clear();S.files.clear();S.upds.clear();S.profiles=[];
 showLogin('');
}

/* ---------- shell ---------- */
const NAV=[['home','الرئيسية','home'],['clients','العملاء','clients'],['subs','المشتركين','wifi'],['tasks','المهام','task'],['admin','الإدارة','staff'],['set','الإعدادات','set']];
const navItems=()=>NAV.filter(([k])=>k!=='admin'||isAdmin());
function startApp(){
 $('#app').innerHTML=`<div class="shell">
 <aside class="side"><div class="brand"><img src="${logoSrc()}" alt="">MB Lines</div>
  <button class="addb" data-act="addclient">${ico('plus')} عميل جديد</button>
  <div id="sideNav"></div><div style="flex:1"></div>
  <div class="sm" style="color:#9fb4e6;padding:8px" id="sideUser"></div></aside>
 <div class="main"><nav class="nav" id="bnav"></nav>
  <header class="top"><img class="logo" src="${logoSrc()}" alt=""><div class="who"><b id="whoName"></b><span id="ttl"></span></div><div class="syncb" id="syncb" data-act="sync"></div><button class="bell" id="bellb" data-act="notif" aria-label="الإشعارات" title="الإشعارات">${ico('bell')}<span class="nbadge" id="nbadge" hidden></span></button><button class="lgout" data-act="logout" aria-label="خروج" title="خروج">${ico('out')}</button></header>
  <div class="page" id="page"></div></div>
 <button class="fab" data-act="addclient" aria-label="عميل جديد">${ico('plus')}</button></div>`;
 const it=navItems();
 $('#bnav').innerHTML='<div class="navr">'+it.map(([k,l])=>`<button data-act="nav" data-v="${k}" class="${S.view===k||(S.view==='client'&&k==='clients')?'on':''}">${ico(NAV.find(n=>n[0]===k)[2])}<span>${l}</span></button>`).join('')+'</div>';
 $('#sideNav').innerHTML=it.map(([k,l])=>`<button data-act="nav" data-v="${k}" class="${S.view===k||(S.view==='client'&&k==='clients')?'on':''}">${ico(NAV.find(n=>n[0]===k)[2])}${l}</button>`).join('');
 $('#whoName').textContent=(S.user.name||S.user.username||'مستخدم')+(isAdmin()?' · مدير':'');
 $('#sideUser').textContent=(S.user.name||'')+(isAdmin()?' · مدير':' · موظف');
 document.body.classList.toggle('no-fab',S.view==='client'||S.view==='admin'||S.view==='set');
 render();paintSync();
}
function render(){
 if(!S.user)return;
 const map={home:vHome,clients:vClients,subs:vSubs,tasks:vTasks,pays:vPays,admin:vAdmin,set:vSet,client:vClient};
 const ttl={home:'الرئيسية',clients:'العملاء',subs:'المشتركين',tasks:'المهام',pays:'مدفوعات الشهر',admin:'الإدارة',set:'الإعدادات',client:'ملف العميل'}[S.view]||'';
 const t=$('#ttl');if(t)t.textContent=ttl;
 $$('#bnav button,#sideNav button').forEach(b=>{const v=b.dataset.v;b.classList.toggle('on',v===S.view||(S.view==='client'&&v==='clients'))});
 document.body.classList.toggle('no-fab',S.view==='client'||S.view==='admin'||S.view==='set');
 const p=$('#page');if(p)p.innerHTML=(map[S.view]||vHome)();
 bindView();paintBell();
}
function bindView(){
 const q=$('#cq');if(q){q.value=S.clientQ;q.oninput=()=>{S.clientQ=q.value;const p=$('#page');p.innerHTML=vClients();const q2=$('#cq');q2.focus();q2.setSelectionRange(q2.value.length,q2.value.length);bindView()}}
}

/* ---------- views ---------- */
function vHome(){
 const cs=clients(),sb=subs(),ot=openTasks();
 const td=today();
 const dueToday=ot.filter(t=>t.data.due&&t.data.due<=td);
 const income=sb.reduce((a,c)=>a+(+c.data.price||0),0);
 const pm=paysThisMonth();const pmTotal=pm.reduce((a,p)=>a+(+p.data.amount||0),0);
 const owed=sb.filter(c=>!paidThisMonth(c.id)).reduce((a,c)=>a+(+c.data.price||0),0);
 const upds=[...S.upds.values()].sort((a,b)=>(b.data.at||0)-(a.data.at||0)).slice(0,7);
 return `<div class="stats">
  <div class="stat s1" data-act="nav" data-v="clients"><b>${cs.length}</b><span>عميل</span><small>كل العملاء</small></div>
  <div class="stat s2" data-act="nav" data-v="subs"><b>${sb.length}</b><span>مشترك</span><small>${income?income.toLocaleString('en-US')+' ج/شهر':''}</small></div>
  <div class="stat s3" data-act="nav" data-v="tasks"><b>${ot.length}</b><span>مهمة مفتوحة</span><small>${dueToday.length} مستحقة اليوم</small></div>
  <div class="stat s5" data-act="nav" data-v="pays"><b>${pmTotal.toLocaleString('en-US')}</b><span>محصل الشهر</span><small>${pm.length} دفعة${owed?' · متبقي '+owed.toLocaleString('en-US')+' ج':''}</small></div></div>
 <div class="row wrap" style="margin-bottom:12px"><button class="btn" data-act="addclient">${ico('plus')} عميل جديد</button><button class="btn sec" data-act="addtask">${ico('plus')} مهمة جديدة</button></div>
 <div class="grid2"><div>
  <div class="card"><h3>مهام مستحقة</h3>${dueToday.length?dueToday.slice(0,6).map(trowTask).join(''):'<div class="empty">مفيش مهام مستحقة النهاردة</div>'}</div>
  <div class="card"><h3>آخر التحديثات</h3>${upds.length?upds.map(u=>{const c=S.clients.get(u.data.clientId);return `<div class="urow" data-act="client" data-id="${u.data.clientId}"><div class="uic">${ico('note')}</div><div style="flex:1;min-width:0"><b>${E(c?c.data.name:'عميل محذوف')}</b><span>${E(updLine(u.data))}</span><small>${fmtTs(u.data.at)} · ${E(staffName(u.data.by))}</small></div></div>`}).join(''):'<div class="empty">لسه مفيش تحديثات</div>'}</div>
 </div><div>
  <div class="card"><h3>عملاء محتاجين متابعة</h3>${cs.filter(c=>c.data.status==='new'||c.data.status==='contacted').slice(0,6).map(c=>crow(c)).join('')||'<div class="empty">تمام، مفيش متابعات</div>'}</div>
 </div></div>`;
}
function crow(c){
 const d=c.data,st=STATUS[d.status]||STATUS.new;
 const last=updsOf(c.id)[0];
 return `<div class="crow" data-act="client" data-id="${c.id}">
  <div class="av">${E((d.name||'?').trim().charAt(0))}</div>
  <div class="cmain"><div class="ctop"><b>${E(d.name)}</b><span class="badge ${st[1]}">${st[0]}</span></div>
   <div class="csub">${cxChip(c)}${d.pkg?`<span class="pk">${E(d.pkg)}${d.price?' · '+E(String(d.price))+' ج':''}</span>`:''}${d.mobile?`<a class="cph" href="tel:${E(d.mobile)}" dir="ltr">${E(d.mobile)}</a><a class="cwa" href="https://wa.me/${E(waNum(d.mobile))}" target="_blank" rel="noopener" aria-label="واتساب">${ico('wa')}</a>`:'<span dir="ltr">—</span>'}${d.landline?`<a class="cph muted2" href="tel:${E(d.landline)}" dir="ltr">أرضي ${E(d.landline)}</a>`:''}</div>
   ${last?`<div class="clast">${ico('clock')}<span>${E(updLine(last.data))} — ${E(staffName(last.data.by))} · ${fmtTs(last.data.at)}</span></div>`:''}</div>
  <div class="cend">${ico('back')}</div></div>`;
}
function vClients(){
 const q=(S.clientQ||'').trim(),f=S.cFilter||'all';
 let list=clients();
 if(f!=='all')list=list.filter(c=>c.data.status===f);
 if(q)list=list.filter(c=>{const d=c.data;return [d.name,d.mobile,d.landline,d.pkg,d.area,d.notes].some(x=>String(x||'').toLowerCase().includes(q.toLowerCase()))||normPh(d.mobile).includes(normPh(q))});
 const chips=[['all','الكل'],['new','جديد'],['contacted','تم التواصل'],['interested','مهتم'],['switching','قيد التحويل'],['subscribed','مشترك'],['refused','رفض']];
 return `<div class="card" style="padding:10px"><div class="srch">${ico('search')}<input type="text" id="cq" placeholder="ابحث بالاسم أو الموبايل أو الباقة" value="${E(S.clientQ||'')}"></div>
  <div class="chips">${chips.map(([k,l])=>`<button class="chipf ${f===k?'on':''}" data-act="cfilter" data-v="${k}">${l}${k!=='all'?` <b>${clients().filter(c=>c.data.status===k).length}</b>`:''}</button>`).join('')}</div></div>
 <div class="sm muted" style="margin:0 4px 8px">${list.length} عميل</div>
 ${list.length?list.map(crow).join(''):'<div class="empty">مفيش عملاء بالفلتر ده</div>'}`;
}
function vSubs(){
 const list=subs().sort((a,b)=>String(b.data.subAt||'').localeCompare(String(a.data.subAt||'')));
 const income=list.reduce((a,c)=>a+(+c.data.price||0),0);
 return `<div class="card subsum"><div><b>${list.length}</b><span>مشترك</span></div><div><b>${income.toLocaleString('en-US')}</b><span>جنيه / شهر</span></div></div>
 ${list.length?list.map(c=>{const d=c.data;return `<div class="crow" data-act="client" data-id="${c.id}"><div class="av ok">${ico('wifi')}</div>
  <div class="cmain"><div class="ctop"><b>${E(d.name)}</b><span class="badge b-done">${E(d.pkg||'مشترك')}${d.price?' · '+E(String(d.price))+' ج':''}</span></div>
  <div class="csub"><span dir="ltr">${E(d.mobile||'—')}</span>${d.price?`<span class="pk">${E(String(d.price))} ج</span>`:''}<span class="sm muted">من ${fmtDs(d.subAt)}</span>${paidThisMonth(c.id)?`<span class="paidchip">✓ مدفوع ${paidThisMonth(c.id)} ج</span>`:'<span class="badge b-late">لم يدفع</span>'}</div></div>
  <div class="cend">${ico('back')}</div></div>`}).join(''):'<div class="empty">لسه مفيش مشتركين. لما تسجّل عميل وتضغط «تم الاشتراك» هيظهر هنا.</div>'}`;
}
function vPays(){
 const td=today(),monthName=MONTHS[+td.slice(5,7)-1]+' '+td.slice(0,4);
 const pays=paysThisMonth().sort((a,b)=>(b.data.at||0)-(a.data.at||0));
 const total=pays.reduce((a,p)=>a+(+p.data.amount||0),0);
 const sb=subs();
 const unpaid=sb.filter(c=>!paidThisMonth(c.id)).sort((a,b)=>(+b.data.price||0)-(+a.data.price||0));
 const paid=sb.filter(c=>paidThisMonth(c.id)).sort((a,b)=>(+b.data.price||0)-(+a.data.price||0));
 const owed=unpaid.reduce((a,c)=>a+(+c.data.price||0),0);
 const expected=sb.reduce((a,c)=>a+(+c.data.price||0),0);
 const srow=c=>{const d=c.data,p=paidThisMonth(c.id);
  return `<div class="crow" data-act="client" data-id="${c.id}"><div class="av ${p?'ok':''}">${p?ico('check'):E((d.name||'?').trim().charAt(0))}</div>
   <div class="cmain"><div class="ctop"><b>${E(d.name)}</b><span class="badge ${p?'b-done':'b-late'}">${p?'دفع':'لم يدفع'}</span></div>
   <div class="csub"><span dir="ltr">${E(d.mobile||'—')}</span>${d.price?`<span class="pk">${E(String(d.price))} ج</span>`:''}${p?`<span class="paidchip">✓ ${p.toLocaleString('en-US')} ج</span>`:''}</div></div>
   <div class="cend">${ico('back')}</div></div>`};
 return `<button class="btn ghost sm" data-act="nav" data-v="home" style="margin-bottom:10px">${ico('back')} الرئيسية</button>
 <div class="card subsum"><div><b>${total.toLocaleString('en-US')}</b><span>محصل ${monthName}</span></div><div><b>${pays.length}</b><span>دفعة</span></div></div>
 <div class="card" style="padding:10px 12px"><div class="row sp"><span class="sm muted">المتوقع من المشتركين الشهر ده</span><b>${expected.toLocaleString('en-US')} ج</b></div><div class="row sp" style="margin-top:6px"><span class="sm muted">متبقي منهم</span><b style="color:var(--bad)">${owed.toLocaleString('en-US')} ج</b></div></div>
 <div class="card"><h3>لسه مدفعوش (${unpaid.length})</h3>${unpaid.length?unpaid.map(srow).join(''):'<div class="empty">كل المشتركين دفعوا الشهر ده</div>'}</div>
 <div class="card"><h3>دفعوا الشهر ده (${paid.length})</h3>${paid.length?paid.map(srow).join(''):'<div class="empty">لسه محدش دفع</div>'}</div>
 <div class="card"><h3>الدفعات المسجلة (${pays.length})</h3>${pays.length?`<div class="paylist">${pays.map(p=>{const c=S.clients.get(p.data.clientId);return `<div class="payrow" data-act="client" data-id="${p.data.clientId}"><div><b>${E(c?c.data.name:'عميل محذوف')}</b><small>${E(p.data.item||'دفعة')} · ${fmtD(p.data.date)} · ${E(staffName(p.data.by))}</small></div><b class="amt">${(+p.data.amount||0).toLocaleString('en-US')} ج</b></div>`}).join('')}</div>`:'<div class="empty">مفيش دفعات مسجلة الشهر ده</div>'}</div>`;
}
function trowTask(t){
 const d=t.data,c=d.clientId?S.clients.get(d.clientId):null;
 const late=d.due&&d.due<today();
 return `<div class="trow ${late?'late':''}" data-act="opentask" data-id="${t.id}">
  <button class="ck ${d.status==='done'?'on':''}" data-act="toggletask" data-id="${t.id}" aria-label="تم">${d.status==='done'?ico('check'):''}</button>
  <div class="tt"><b style="${d.status==='done'?'text-decoration:line-through;opacity:.6':''}">${E(d.title)}</b><span>${c?'👤 '+E(c.data.name)+' · ':''}${d.due?(late?'متأخرة · ':'')+fmtDs(d.due):'بدون موعد'}${d.by&&d.by!==S.user.id?' · '+E(staffName(d.by)):''}</span></div>
  <div class="cend">${ico('back')}</div></div>`;
}
function vTasks(){
 const f=S.taskFilter||'open';
 let list=[...S.tasks.values()];
 if(f==='open')list=list.filter(t=>t.data.status!=='done');
 if(f==='done')list=list.filter(t=>t.data.status==='done');
 list.sort((a,b)=>String(a.data.due||'9999').localeCompare(String(b.data.due||'9999')));
 return `<div class="seg" style="margin-bottom:12px">${[['open','مفتوحة'],['done','مكتملة'],['all','الكل']].map(([k,l])=>`<button class="${f===k?'on':''}" data-act="tfilter" data-v="${k}">${l}</button>`).join('')}</div>
 <button class="btn" style="width:100%;margin-bottom:12px" data-act="addtask">${ico('plus')} مهمة جديدة</button>
 ${list.length?list.map(trowTask).join(''):'<div class="empty">مفيش مهام هنا</div>'}`;
}
function vClient(){
 const c=S.clients.get(S.curClient);if(!c){S.view='clients';return vClients()}
 const d=c.data,st=STATUS[d.status]||STATUS.new;
 const up=updsOf(c.id),ts=tasksOf(c.id).filter(t=>t.data.status!=='done');
 const slots=[['idf','بطاقة — وجه','card'],['idb','بطاقة — ظهر','card'],['router','الراوتر','router']];
 return `<button class="btn ghost sm" data-act="nav" data-v="clients" style="margin-bottom:10px">${ico('back')} العملاء</button>
 <div class="card clihead"><div class="row sp"><div class="row"><div class="av big">${E((d.name||'?').charAt(0))}</div><div><h2>${E(d.name)}</h2><span class="badge ${st[1]}">${st[0]}</span>${d.pkg?` <span class="badge">${E(d.pkg)}${d.price?' · '+E(String(d.price))+' ج':''}</span>`:''}</div></div>
  <button class="btn sec sm" data-act="editclient" data-id="${c.id}" aria-label="تعديل">${ico('edit')}</button></div>
  <div class="row wrap" style="margin-top:12px">
   ${d.mobile?`<a class="btn sm ghost" href="tel:${E(d.mobile)}">${ico('phone')} اتصال</a><a class="btn sm ok" href="https://wa.me/${E(waNum(d.mobile))}" target="_blank" rel="noopener">${ico('wa')} واتساب</a>`:''}
   ${d.status!=='subscribed'?`<button class="btn sm ghost" data-act="orangeok" data-id="${c.id}">${ico('bolt')} تم تفعيل أورنج</button><button class="btn sm" data-act="subscribe" data-id="${c.id}">${ico('wifi')} تم الاشتراك</button>`:`<button class="btn sm ghost" data-act="unsubscribe" data-id="${c.id}">إلغاء الاشتراك</button>`}
  </div>
  ${up.length?`<div class="lasttouch">${ico('clock')}<span>آخر تحديث: <b>${E(UPDK[up[0].data.kind]||'')}</b>${up[0].data.text?' — '+E(up[0].data.text):''}</span><small>${E(staffName(up[0].data.by))} · ${fmtTs(up[0].data.at)}</small></div>`:'<div class="lasttouch empty2">لسه مفيش تحديث — أول ما تكتب «ايه اللي تم» هيظهر هنا مين آخر واحد لمس العميل وامتى.</div>'}</div>
 ${cancelBlock(c)}
 <div class="card"><h3>البيانات</h3><div class="info">
  <div><small>الموبايل — واتساب</small>${d.mobile?`<a class="telink wa" href="https://wa.me/${E(waNum(d.mobile))}" target="_blank" rel="noopener">${ico('wa')}<span dir="ltr">${E(d.mobile)}</span></a>`:'<span>—</span>'}</div>
  <div><small>الأرضي — اتصال</small>${d.landline?`<a class="telink" href="tel:${E(d.landline)}">${ico('phone')}<span dir="ltr">${E(d.landline)}</span></a>`:'<span>—</span>'}</div>
  <div><small>الباقة</small><span>${E(d.pkg||'—')}</span></div>
  <div><small>السعر</small><span>${d.price?E(String(d.price))+' ج':'—'}</span></div>
  <div><small>المنطقة / العنوان</small><span>${E(d.area||'—')}</span></div>
  <div><small>${d.status==='subscribed'?'تاريخ الاشتراك':'أضيف بواسطة'}</small><span>${d.status==='subscribed'?(d.subAt?fmtD(d.subAt):'—'):E(staffName(c.owner))}</span></div>
 </div>${d.mobile?'<div class="tapnote">اضغط على رقم الموبايل يفتح واتساب العميل على طول.</div>':''}${d.notes?`<div class="sm" style="background:var(--bg);border-radius:10px;padding:8px 10px;margin-top:6px">${E(d.notes)}</div>`:''}</div>
 <div class="card"><h3>ملفات العميل</h3><div class="files">${slots.map(([k,l,ic])=>{const f=fileSlot(c.id,k);
  return `<div class="fslot ${f?'has':''}" data-act="${f?'viewfile':'addfile'}" data-id="${f?f.id:c.id}" data-slot="${k}">
   ${f?`<img src="${f.data.data}" alt="${l}">`:`<div class="fic">${ico(ic)}</div>`}
   <span>${l}</span>${f?`<button class="fx" data-act="delfile" data-id="${f.id}" aria-label="حذف">✕</button><button class="fd" data-act="dlfile" data-id="${f.id}" aria-label="حفظ الصورة">${ico('dl')}</button>`:'<small>اضغط للتصوير أو الرفع</small>'}</div>`}).join('')}</div>
 <div class="sm muted" style="margin-top:8px">${filesOf(c.id).length?'زر ⬇ على الصورة يحفظها على جهازك بالاسم والتاريخ.':'لما ترفع صورة البطاقة أو الراوتر هتقدر تحفظها على جهازك.'}</div></div>
 <div class="card"><h3>المدفوعات</h3>
  <div class="paysum"><div><small>إجمالي المدفوع</small><b>${payTotal(c.id).toLocaleString('en-US')} ج</b></div><div><small>هذا الشهر</small><b>${paidThisMonth(c.id).toLocaleString('en-US')} ج</b></div></div>
  ${paysOf(c.id).length?`<div class="paylist">${paysOf(c.id).map(p=>`<div class="payrow"><div><b>${E(p.data.item||'دفعة')}</b><small>${fmtD(p.data.date)} · ${E(staffName(p.data.by))}</small></div><div class="row" style="gap:8px"><b class="amt">${(+p.data.amount||0).toLocaleString('en-US')} ج</b><button class="x sm" data-act="delpay" data-id="${p.id}" aria-label="حذف">✕</button></div></div>`).join('')}</div>`:'<div class="empty">مفيش مدفوعات مسجلة</div>'}
  <button class="btn ok sm" style="margin-top:8px" data-act="addpay" data-id="${c.id}">${ico('plus')} تسجيل دفعة</button></div>
 <div class="card"><h3>تحديث جديد</h3>
  <div class="upform"><select id="uk" onchange="ukHint(this)">${PICKK.map(k=>`<option value="${k}">${UPDK[k]}</option>`).join('')}</select>
  <textarea id="ut" rows="3" placeholder="ايه اللي تم مع العميل؟ مثال: اتصلت بيه ووعد يرد بعد ما يشوف التغطية"></textarea>
  <div class="ukhint" id="ukh"></div>
  <button class="btn" data-act="addupdate" data-id="${c.id}">${ico('plus')} حفظ التحديث</button></div></div>
 <div class="card"><h3>سجل التحديثات (${up.length})</h3>${up.length?`<div class="hist">${up.map(u=>`<div><b>${E(UPDK[u.data.kind]||'')}</b>${u.data.text?' '+E(u.data.text):''}<small>${fmtTs(u.data.at)} · ${E(staffName(u.data.by))}</small></div>`).join('')}</div>`:'<div class="empty">لسه مفيش تحديثات على العميل ده</div>'}</div>
 <div class="card"><h3>مهام العميل</h3>${ts.length?ts.map(trowTask).join(''):'<div class="empty">مفيش مهام</div>'}<button class="btn sec sm" style="margin-top:8px" data-act="addtask" data-id="${c.id}">${ico('plus')} مهمة للعميل</button></div>`;
}
function vAdmin(){
 const ps=S.profiles||[];
 const pend=ps.filter(p=>!p.approved);
 const pk=(S.cfg.pkg||DEFPKG);
 return `<div class="card"><h3>اسم المركز ورقم التواصل</h3><div class="row"><input type="text" id="cname" value="${E(S.cfg.center||'')}" style="flex:1;min-width:0"></div>
  <div class="row" style="margin-top:8px"><input type="tel" id="cphone" dir="ltr" value="${E(contactPhone())}" placeholder="01xxxxxxxxx" style="flex:1;min-width:0"><button class="btn sm" data-act="savecenter">حفظ</button></div>
  <p class="sm muted" style="margin:8px 0 0">الاسم والرقم بيظهروا في صفحة الدخول، والرقم بيفتح واتساب على طول.</p></div>
 <div class="card"><h3>إضافة موظف</h3>
  <div class="fg"><label class="f"><span>الاسم</span><input type="text" id="sn" placeholder="مثال: شهد"></label>
  <label class="f"><span>اسم الدخول</span><input type="text" id="su" dir="ltr" placeholder="shahd"></label>
  <label class="f full"><span>البريد الإلكتروني</span><input type="email" id="se" dir="ltr" placeholder="name@mblines.local"></label>
  <label class="f full"><span>كلمة المرور</span><input type="text" id="sp" dir="ltr" placeholder="6 أحرف على الأقل"></label></div>
  <div class="err" id="sErr"></div><button class="btn" data-act="addstaff">${ico('plus')} إنشاء الحساب</button>
  <p class="sm muted" style="margin:8px 0 0">الموظف يدخل باسم الدخول أو البريد، ويشوف نفس العملاء والمهام.</p></div>
 ${pend.length?`<div class="card"><h3>في انتظار الموافقة</h3>${pend.map(p=>`<div class="prow"><b>${E(p.name||p.email)}</b><span class="sm muted" dir="ltr">${E(p.email)}</span><button class="btn sm ok" data-act="approve" data-id="${p.id}">موافقة</button></div>`).join('')}</div>`:''}
 <div class="card"><h3>الحسابات (${ps.length})</h3>${ps.map(p=>`<div class="prow"><div style="min-width:0"><b>${E(p.name||p.email)}</b>${p.role==='admin'?' <span class="badge">مدير</span>':''}<div class="sm muted" dir="ltr">${E([p.username,p.email].filter(Boolean).join(' · '))}</div></div><div class="row" style="gap:6px;flex:none">${p.role!=='admin'?`<button class="btn sm ghost" data-act="toggstaff" data-id="${p.id}">${p.approved?'إيقاف':'تفعيل'}</button><button class="btn sm sec" data-act="passreset" data-id="${p.id}">كلمة المرور</button>`:'<span class="badge b-done">مفعّل</span>'}</div></div>`).join('')||'<div class="empty">مفيش حسابات</div>'}</div>
 <div class="card"><h3>الباقات والأسعار</h3><div id="pkgList">${pk.map((p,i)=>`<div class="row" style="margin-bottom:8px"><input type="text" data-pk="n" data-i="${i}" value="${E(p.name)}" style="min-width:0;font-size:13.5px"><input type="number" data-pk="p" data-i="${i}" value="${E(String(p.price))}" style="max-width:76px"><button class="btn sm bad" data-act="delpkg" data-id="${i}">✕</button></div>`).join('')}</div>
  <button class="btn sec sm" data-act="addpkg">${ico('plus')} باقة</button> <button class="btn sm" data-act="savepkg">حفظ الباقات</button></div>
 <div class="card"><h3>تغيير كلمة المرور بتاعتي</h3>
  <div class="fg"><label class="f"><span>كلمة المرور الجديدة</span><input type="password" id="cp1" dir="ltr"></label>
  <label class="f"><span>تأكيدها</span><input type="password" id="cp2" dir="ltr"></label></div>
  <div class="err" id="cpErr"></div><button class="btn sm" data-act="chpass">تغيير</button></div>`;
}
function vSet(){
 return `<div class="card"><h3>حسابي</h3><label class="f"><span>الاسم الظاهر</span><input type="text" id="mn" value="${E(S.user.name||'')}"></label>
  <button class="btn sm" data-act="savename">حفظ</button>
  <div class="sm muted" style="margin-top:8px">${E(S.user.email||'')}${isAdmin()?' · مدير':''} · ${S.mode==='cloud'?'متصل بالسحابة':'على هذا الجهاز'}</div></div>
 <div class="card"><h3>تغيير كلمة المرور</h3>
  <div class="fg"><label class="f"><span>كلمة المرور الجديدة</span><input type="password" id="cp1" dir="ltr"></label>
  <label class="f"><span>تأكيدها</span><input type="password" id="cp2" dir="ltr"></label></div>
  <div class="err" id="cpErr"></div><button class="btn sm" data-act="chpass">تغيير</button></div>
 <div class="card"><h3>نسخة احتياطية</h3><p class="sm muted">تنزيل كل البيانات في ملف، واستعادتها على أي جهاز.</p>
  <div class="row wrap"><button class="btn sm" data-act="backup">⬇ تنزيل نسخة</button><label class="btn sec sm" style="cursor:pointer">⬆ استعادة<input type="file" id="restF" accept=".json" hidden></label></div></div>
 <div class="card"><h3>خروج</h3><button class="btn ghost" data-act="logout">تسجيل الخروج</button></div>`;
}

/* ---------- forms ---------- */
function field(id,l,inner,cls){return `<label class="f ${cls||''}"><span>${l}</span>${inner}</label>`}
const FSLOTS=[['idf','بطاقة — وجه','card'],['idb','بطاقة — ظهر','card'],['router','الراوتر','router']];
let PEND={},PFCID='';
function formFilesHTML(){
 return FSLOTS.map(([k,l,ic])=>{
  const pend=PEND[k],ex=PFCID?fileSlot(PFCID,k):null,src=pend||(ex?ex.data.data:'');
  return `<div class="fslot ${src?'has':''}" data-act="pickform" data-slot="${k}">
   ${src?`<img src="${src}" alt="${l}">`:`<div class="fic">${ico(ic)}</div>`}
   <span>${l}</span>${src?'':'<small>اضغط للتصوير أو الرفع</small>'}</div>`}).join('')}
function paintFormFiles(){const el=$('#pfiles');if(el)el.innerHTML=formFilesHTML()}
function pkgIndex(pk,d){if(!d||!d.pkg)return -1;let i=pk.findIndex(x=>x.name===d.pkg&&(!d.price||+x.price===+d.price));if(i<0)i=pk.findIndex(x=>x.name===d.pkg);return i}
function pkgOptions(pk,d){const si=pkgIndex(pk,d);return `<option value="">— بدون —</option>`+pk.map((p,i)=>`<option value="${i}" data-name="${E(p.name)}" data-price="${p.price}" ${i===si?'selected':''}>${E(p.name)} — ${p.price} ج${p.old?' (باقة قديمة)':''}</option>`).join('')}
function pkgPick(sel){const el=$(sel);const o=el&&el.selectedOptions[0];return (o&&o.dataset.name)?{pkg:o.dataset.name,price:+o.dataset.price||0}:{pkg:'',price:0}}
function clientForm(c){
 const d=c?c.data:{};PEND={};PFCID=c?c.id:'';
 const pk0=(S.cfg.pkg||DEFPKG);
 const pk=(d.pkg&&!pk0.some(x=>x.name===d.pkg))?[...pk0,{name:d.pkg,price:+d.price||0,old:1}]:pk0;
 sheet(`<h2><span>${c?'تعديل بيانات العميل':'عميل جديد'}</span><button class="x" data-act="close">✕</button></h2>
 ${field('fn','الاسم *',`<input type="text" id="fn" value="${E(d.name||'')}" placeholder="اسم العميل">`)}
 <div class="fg">${field('fm','رقم الموبايل',`<input type="tel" id="fm" dir="ltr" inputmode="tel" value="${E(d.mobile||'')}" placeholder="01xxxxxxxxx">`)}
 ${field('fl','رقم الأرضي',`<input type="tel" id="fl" dir="ltr" inputmode="tel" value="${E(d.landline||'')}" placeholder="02xxxxxxxx">`)}
 ${field('fp','الباقة',`<select id="fp">${pkgOptions(pk,d)}</select>`,'full')}
 ${field('fr','السعر',`<input type="number" id="fr" value="${E(String(d.price||''))}" placeholder="بالجنيه">`)}
 ${field('fs','الحالة',`<select id="fs">${Object.entries(STATUS).filter(([k])=>k!=='subscribed').map(([k,v])=>`<option value="${k}" ${d.status===k?'selected':''}>${v[0]}</option>`).join('')}</select>`)}
 ${field('fa','المنطقة / العنوان',`<input type="text" id="fa" value="${E(d.area||'')}" placeholder="برشوم الكبرى...">`,'full')}
 </div>
 <div class="fg">${field('fpay','المدفوع — البند',`<input type="text" id="fpay" list="fItems" value="" placeholder="اشتراك شهري / تركيب / راوتر"><datalist id="fItems"><option value="اشتراك شهري"><option value="تركيب"><option value="راوتر"><option value="تجديد"></datalist>`)}
 ${field('famt','المبلغ',`<input type="number" id="famt" inputmode="numeric" placeholder="بالجنيه">`)}</div>
 ${field('fno','ملاحظات',`<textarea id="fno" placeholder="أي تفاصيل تانية">${E(d.notes||'')}</textarea>`)}
 <div class="pfwrap"><span class="pfh">صور العميل — البطاقة والراوتر</span><div class="files" id="pfiles">${formFilesHTML()}</div></div>
 <div class="err" id="fErr"></div>
 <button class="btn" style="width:100%" data-act="saveclient" data-id="${c?c.id:''}">حفظ</button>`);
 setTimeout(()=>{const p=$('#fp');if(p)p.onchange=()=>{const o=p.selectedOptions[0];if(o&&o.dataset.price)$('#fr').value=o.dataset.price}},0);
}
function subscribeForm(c){
 const d=c.data;
 const pk0=(S.cfg.pkg||DEFPKG);
 const pk=(d.pkg&&!pk0.some(x=>x.name===d.pkg))?[...pk0,{name:d.pkg,price:+d.price||0,old:1}]:pk0;
 sheet(`<h2><span>تم الاشتراك</span><button class="x" data-act="close">✕</button></h2>
 <p class="sm muted" style="margin-top:-6px">${E(d.name)} هيتنقل لقسم المشتركين.</p>
 ${field('sPkg','الباقة',`<select id="sPkg">${pkgOptions(pk,d)}</select>`)}
 <div class="fg">${field('sPrice','السعر الشهري',`<input type="number" id="sPrice" value="${E(String(d.price||''))}">`)}${field('sDate','تاريخ الاشتراك',`<input type="date" id="sDate" value="${today()}">`)}</div>
 <button class="btn ok" style="width:100%" data-act="dosub" data-id="${c.id}">${ico('check')} تأكيد الاشتراك</button>`);
 setTimeout(()=>{const p=$('#sPkg');if(p)p.onchange=()=>{const o=p.selectedOptions[0];if(o&&o.dataset.price)$('#sPrice').value=o.dataset.price}},0);
}
function payForm(cid){
 const c=S.clients.get(cid);const d=c?c.data:{};
 const items=['اشتراك شهري','تركيب','راوتر','تجديد','أخرى'];
 sheet(`<h2><span>تسجيل دفعة</span><button class="x" data-act="close">✕</button></h2>
 <p class="sm muted" style="margin-top:-6px">${E(d.name||'')}</p>
 ${field('pIt','البند',`<input type="text" id="pIt" list="pItems" value="اشتراك شهري"><datalist id="pItems">${items.map(i=>`<option value="${i}">`).join('')}</datalist>`)}
 <div class="fg">${field('pAm','المبلغ *',`<input type="number" id="pAm" inputmode="numeric" value="${E(String(d.price||''))}" placeholder="بالجنيه">`)}${field('pDt','التاريخ',`<input type="date" id="pDt" value="${today()}">`)}</div>
 ${field('pNo','ملاحظات',`<input type="text" id="pNo" placeholder="اختياري">`)}
 <div class="err" id="pErr"></div>
 <button class="btn ok" style="width:100%" data-act="savepay" data-id="${cid}">${ico('check')} حفظ الدفعة</button>`);
}
function taskForm(cid){
 sheet(`<h2><span>مهمة جديدة</span><button class="x" data-act="close">✕</button></h2>
 ${field('tn','المهمة *',`<input type="text" id="tn" placeholder="مثال: تركيب خط لعنوان جديد">`)}
 ${field('tc','العميل',`<select id="tc"><option value="">— بدون عميل —</option>${clients().map(c=>`<option value="${c.id}" ${cid===c.id?'selected':''}>${E(c.data.name)}</option>`).join('')}</select>`)}
 <div class="fg">${field('td','تاريخ',`<input type="date" id="td" value="${today()}">`)}${field('ta','إسناد لـ',`<select id="ta">${(S.profiles||[]).filter(p=>p.approved).map(p=>`<option value="${p.id}" ${S.user&&p.id===S.user.id?'selected':''}>${E(p.name||p.email)}</option>`).join('')||`<option value="${S.user?S.user.id:''}">${E(myName())}</option>`}</select>`)}</div>
 ${field('tno','ملاحظات',`<textarea id="tno"></textarea>`)}
 <div class="err" id="tErr"></div>
 <button class="btn" style="width:100%" data-act="savetask">حفظ</button>`);
}
const SLOTL={idf:'بطاقة وجه',idb:'بطاقة ظهر',router:'الراوتر'};
function photoName(f,c){const who=((c&&c.data&&c.data.name)||'عميل');const lbl=SLOTL[f.data.slot]||'صورة';
 return (who+' - '+lbl+' - '+today()+'.jpg').replace(/[\\/:*?"<>|]/g,' ').replace(/\s+/g,' ').trim()}
function dataUrlBlob(u){const m=/^data:([^;,]+)[^,]*,(.*)$/.exec(String(u||''));if(!m)return null;
 const bin=atob(m[2]);const arr=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);return new Blob([arr],{type:m[1]})}
function dlPhoto(fid){
 const f=typeof fid==='string'?S.files.get(fid):fid;if(!f||!f.data||!f.data.data){toast('الصورة مش موجودة');return}
 const blob=dataUrlBlob(f.data.data);if(!blob){toast('تعذر تجهيز الصورة');return}
 const nm=photoName(f,S.clients.get(f.data.clientId));
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nm;a.rel='noopener';
 document.body.appendChild(a);a.click();setTimeout(()=>{try{URL.revokeObjectURL(a.href)}catch(e){}a.remove()},6000);
 toast('بيتم حفظ الصورة على جهازك')}
function viewFile(fid){
 const f=S.files.get(fid);if(!f)return;
 sheet(`<h2><span>${f.data.slot==='router'?'صورة الراوتر':f.data.slot==='idb'?'البطاقة — ظهر':'البطاقة — وجه'}</span><button class="x" data-act="close">✕</button></h2>
 <img src="${f.data.data}" style="width:100%;border-radius:14px" alt="">
 <div class="row wrap" style="margin-top:10px"><button class="btn ok sm" data-act="dlfile" data-id="${f.id}">${ico('dl')} حفظ الصورة</button><button class="btn bad sm" data-act="delfile" data-id="${f.id}">${ico('trash')} حذف الصورة</button><button class="btn ghost sm" data-act="close">إغلاق</button></div>`);
}

/* ---------- orange activation / subscribe helper ---------- */
async function markSubscribed(cid){
 const c=S.clients.get(cid);if(!c)return false;
 if(c.data.status==='subscribed')return false;
 await saveRec('client',cid,{...c.data,status:'subscribed',subAt:c.data.subAt||today()});
 return true;
}
function ukHint(sel){
 const v=sel?sel.value:'';const ta=$('#ut'),h=$('#ukh');
 const PH={offer:'اكتب العرض اللي نزلته: مثال: عرض 70 جيجا بـ 450 ج بدل 500 أول 3 شهور',
  orange:'تفاصيل التفعيل لو عايز: رقم الخط على أورنج، تاريخ التفعيل…'};
 if(ta)ta.placeholder=PH[v]||'ايه اللي تم مع العميل؟ مثال: اتصلت بيه ووعد يرد بعد ما يشوف التغطية';
 if(!h)return;
 if(v==='orange'){h.className='ukhint on';h.textContent='حفظ التحديث ده هينقل العميل تلقائي لقسم المشتركين.'}
 else if(v==='offer'){h.className='ukhint on';h.textContent='العرض هيتسجل في سجل العميل وفي آخر تحديث — اكتب تفاصيله تحت.'}
 else {h.className='ukhint';h.textContent=''}
}

/* ---------- actions ---------- */
const ACT={
 close:()=>closeSheet(),
 nav:(id,v)=>{closeSheet();S.view=v||id;S.curClient=null;render();window.scrollTo(0,0)},
 client:id=>{S.curClient=id;S.view='client';render();window.scrollTo(0,0)},
 cfilter:(id,v)=>{S.cFilter=v||id;render()},
 tfilter:(id,v)=>{S.taskFilter=v||id;render()},
 addclient:()=>clientForm(null),
 editclient:id=>clientForm(S.clients.get(id)),
 pickform:(id,v,slot)=>{
  const inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.hidden=true;inp.id='pfinp';
  document.body.appendChild(inp);const done=()=>setTimeout(()=>inp.remove(),0);
  inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f){done();return}
   toast('جارٍ تجهيز الصورة…');const img=await compress(f);done();if(!img){toast('تعذر قراءة الصورة');return}
   PEND[slot]=img;paintFormFiles();toast('الصورة جاهزة — هتتحفظ مع العميل')};
  inp.oncancel=done;
  inp.click();
 },
 saveclient:id=>{
  const name=$('#fn').value.trim();if(!name){$('#fErr').textContent='اكتب اسم العميل';return}
  const d={name,mobile:$('#fm').value.trim(),landline:$('#fl').value.trim(),pkg:pkgPick('#fp').pkg,price:+($('#fr').value||0)||null,area:$('#fa').value.trim(),status:$('#fs').value,notes:$('#fno').value.trim()};
  const old=id?S.clients.get(id):null;
  const data={...(old?old.data:{}),...d,createdAt:(old?old.data.createdAt:Date.now())};
  const cid=id||uid(),item=$('#fpay').value.trim(),amt=+($('#famt').value||0);
  saveRec('client',cid,data).then(async()=>{
   if(item&&amt)await saveRec('pay',uid(),{clientId:cid,item,amount:amt,date:today(),note:'',at:Date.now(),by:S.user.id});
   const pend={...PEND};PEND={};
   for(const slot of Object.keys(pend)){const old=PFCID?fileSlot(PFCID,slot):null;
    await saveRec('file',old?old.id:uid(),{clientId:cid,slot,name:slot+'.jpg',type:'image/jpeg',data:pend[slot],at:Date.now(),by:S.user.id})}
   if(old){
    const ch=[],sv=v=>String(v==null?'':v);
    const cmp=(k,l)=>{if(sv(old.data[k])!==sv(data[k]))ch.push(l+': '+(sv(old.data[k])||'—')+' ← '+(sv(data[k])||'—'))};
    cmp('name','الاسم');cmp('pkg','الباقة');cmp('price','السعر');cmp('mobile','الموبايل');cmp('landline','الأرضي');cmp('area','المنطقة');
    if(sv(old.data.status)!==sv(data.status))ch.push('الحالة: '+((STATUS[old.data.status]||[])[0]||'—')+' ← '+((STATUS[data.status]||[])[0]||'—'));
    if(ch.length)await saveRec('upd',uid(),{clientId:cid,kind:'edit',text:ch.join(' · '),at:Date.now(),by:S.user.id});
   }
   closeSheet();if(!id){S.curClient=null;S.view='clients'}render();toast(id?'تم التعديل':'تم إضافة العميل')});
 },
 subscribe:id=>subscribeForm(S.clients.get(id)),
 dosub:id=>{
  const c=S.clients.get(id);const data={...c.data,pkg:pkgPick('#sPkg').pkg||c.data.pkg,price:+($('#sPrice').value||0)||null,status:'subscribed',subAt:$('#sDate').value||today()};
  saveRec('client',id,data).then(()=>saveRec('upd',uid(),{clientId:id,kind:'activate',text:'تم الاشتراك'+(data.pkg?' — '+data.pkg:''),at:Date.now(),by:S.user.id})).then(()=>{closeSheet();render();toast('تم نقله للمشتركين')});
 },
 unsubscribe:id=>{const c=S.clients.get(id);if(!confirm('إرجاع العميل لغير مشترك؟'))return;saveRec('client',id,{...c.data,status:'contacted',subAt:null}).then(()=>{render();toast('تم')})},
 addupdate:id=>{
  const kind=$('#uk').value;let tx=$('#ut').value.trim();
  if(!tx&&kind!=='orange'){toast('اكتب التحديث الأول');return}
  if(!tx)tx='الخط اتنقل على أورنج';
  saveRec('upd',uid(),{clientId:id,kind,text:tx,at:Date.now(),by:S.user.id}).then(async()=>{
   if(kind==='orange'){const moved=await markSubscribed(id);toast(moved?'اتسجل — والعميل بقى مشترك':'اتسجل')}
   else toast('تم حفظ التحديث');
   render();
  });
 },
 orangeok:id=>{
  const c=S.clients.get(id);if(!c)return;
  if(c.data.status==='subscribed')return;
  saveRec('upd',uid(),{clientId:id,kind:'orange',text:'الخط اتنقل على أورنج',at:Date.now(),by:S.user.id})
   .then(()=>markSubscribed(id)).then(()=>{render();toast('تم تفعيل أورنج — العميل بقى مشترك')});
 },
 addpay:id=>payForm(id),
 savepay:id=>{
  const am=+($('#pAm').value||0);if(!am){$('#pErr').textContent='اكتب المبلغ';return}
  saveRec('pay',uid(),{clientId:id,item:$('#pIt').value.trim()||'دفعة',amount:am,date:$('#pDt').value||today(),note:$('#pNo').value.trim(),at:Date.now(),by:S.user.id}).then(()=>{closeSheet();render();toast('تم تسجيل الدفعة')});
 },
 delpay:id=>{const p=S.pays.get(id);if(!p||!confirm('حذف الدفعة؟'))return;delRec(p).then(()=>{render();toast('تم الحذف')})},
 addtask:cid=>taskForm(cid||null),
 savetask:()=>{
  const title=$('#tn').value.trim();if(!title){$('#tErr').textContent='اكتب المهمة';return}
  saveRec('task',uid(),{title,clientId:$('#tc').value||null,due:$('#td').value||null,notes:$('#tno').value.trim(),status:'open',by:S.user.id,assignee:$('#ta').value||null},{assignee:$('#ta').value||null}).then(()=>{closeSheet();render();toast('تمت إضافة المهمة')});
 },
 opentask:id=>{
  const t=S.tasks.get(id);if(!t)return;const d=t.data,c=d.clientId?S.clients.get(d.clientId):null;
  sheet(`<h2><span>${E(d.title)}</span><button class="x" data-act="close">✕</button></h2>
   <div class="info"><div><small>الحالة</small><span>${d.status==='done'?'مكتملة':'مفتوحة'}</span></div><div><small>الموعد</small><span>${d.due?fmtD(d.due):'—'}</span></div>
   <div><small>العميل</small><span>${c?E(c.data.name):'—'}</span></div><div><small>أضافها</small><span>${E(staffName(d.by))}</span></div></div>
   ${d.notes?`<p class="sm">${E(d.notes)}</p>`:''}
   <div class="row wrap">${d.status!=='done'?`<button class="btn ok" data-act="toggletask" data-id="${id}">${ico('check')} تم التنفيذ</button>`:`<button class="btn ghost" data-act="toggletask" data-id="${id}">إرجاع كمفتوحة</button>`}
   ${c?`<button class="btn sec" data-act="client" data-id="${c.id}">ملف العميل</button>`:''}
   <button class="btn bad sm" data-act="deltask" data-id="${id}">${ico('trash')} حذف</button></div>`);
 },
 toggletask:id=>{
  const t=S.tasks.get(id);if(!t)return;const done=t.data.status==='done';
  saveRec('task',id,{...t.data,status:done?'open':'done',doneAt:done?null:Date.now(),doneBy:done?null:S.user.id}).then(()=>{if(hasSheet())closeSheet();render()});
 },
 deltask:id=>{const t=S.tasks.get(id);if(!t||!confirm('حذف المهمة؟'))return;delRec(t).then(()=>{closeSheet();render()})},
 addfile:(id,v,slot)=>{
  const inp=document.createElement('input');inp.type='file';inp.accept='image/*';
  inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f)return;
   toast('جارٍ تجهيز الصورة…');
   const img=await compress(f);if(!img){toast('تعذر قراءة الصورة');return}
   const old=fileSlot(id,slot);
   await saveRec('file',old?old.id:uid(),{clientId:id,slot,name:f.name||slot,type:'image/jpeg',data:img,at:Date.now(),by:S.user.id});
   render();toast('تم حفظ الصورة')};
  inp.click();
 },
 viewfile:id=>viewFile(id),
 dlfile:id=>dlPhoto(id),
 cstep:(id,v)=>{
  const c=S.clients.get(id);if(!c)return;
  const i=CSTEPS.findIndex(s=>s[0]===v);if(i<0)return;
  const cur=cstageOf(c),cancel={...(c.data.cancel||{})};
  if(i<=cur){
   if(!confirm('تشيل مرحلة «'+CSTEPS[i][1]+'» والمراحل اللي بعدها؟'))return;
   for(let k=i;k<CSTEPS.length;k++)delete cancel[CSTEPS[k][0]];
   saveRec('client',id,{...c.data,cancel,weCancel:null})
    .then(()=>saveRec('upd',uid(),{clientId:id,kind:'note',text:'تراجع عن مرحلة: '+CSTEPS[i][1],at:Date.now(),by:S.user.id}))
    .then(()=>{render();toast('تم شيل المرحلة')});
   return;
  }
  const at=Date.now();
  for(let k=cur+1;k<=i;k++)cancel[CSTEPS[k][0]]={at,by:S.user.id};
  saveRec('client',id,{...c.data,cancel,weCancel:null})
   .then(()=>saveRec('upd',uid(),{clientId:id,kind:CSTAGEK[CSTEPS[i][0]],text:'',at,by:S.user.id}))
   .then(()=>{render();toast('اتسجل: '+CSTEPS[i][1])});
 },
 notif:()=>notifSheet(),
 delfile:id=>{const f=S.files.get(id);if(!f||!confirm('حذف الصورة؟'))return;delRec(f).then(()=>{closeSheet();render();toast('تم الحذف')})},
 addstaff:async()=>{
  const name=$('#sn').value.trim(),un=$('#su').value.trim().toLowerCase(),em=$('#se').value.trim().toLowerCase(),pw=$('#sp').value;
  const er=$('#sErr');er.textContent='';
  if(!name||!em||!pw){er.textContent='الاسم والبريد وكلمة المرور مطلوبين';return}
  if(pw.length<6){er.textContent='كلمة المرور 6 أحرف على الأقل';return}
  try{
   const j=await authCall('signup',{email:em,password:pw,data:{name}});
   const uidNew=j.user?j.user.id:(j.id||null);
   if(!uidNew)throw new Error('تعذر إنشاء الحساب');
   await api('/rest/v1/ln_profiles',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({id:uidNew,email:em,name,username:un,role:'staff',approved:true})});
   S.profiles=[...(S.profiles||[]),{id:uidNew,email:em,name,username:un,role:'staff',approved:true}];await metaSet('profiles',S.profiles);
   render();toast('تم إنشاء حساب '+name);
  }catch(e){er.textContent=/already/i.test(e.message)?'البريد مستخدم بالفعل':'تعذر إنشاء الحساب: '+e.message}
 },
 approve:async id=>{try{await api('/rest/v1/ln_profiles?id=eq.'+id,{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({approved:true})});S.profiles=S.profiles.map(p=>p.id===id?{...p,approved:true}:p);await metaSet('profiles',S.profiles);render();toast('تمت الموافقة')}catch(e){toast('تعذر: '+e.message)}},
 savename:()=>{const n=$('#mn').value.trim();if(!n)return;S.user.name=n;metaSet('profile',{role:S.user.role,approved:S.user.approved,name:n,username:S.user.username||''});if(S.mode==='cloud')api('/rest/v1/ln_profiles?id=eq.'+S.user.id,{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({name:n})}).catch(()=>{});startApp();toast('تم')},
 savecenter:()=>{const n=$('#cname').value.trim();const ph=$('#cphone')?$('#cphone').value.trim():'';if(!n)return;S.cfg.center=n;if(ph)S.cfg.phone=ph;saveRec('setting','cfg',S.cfg).then(()=>{render();toast('تم الحفظ')})},
 chpass:async()=>{const a=$('#cp1').value,b=$('#cp2').value,er=$('#cpErr');er.textContent='';
  if(a.length<6){er.textContent='كلمة المرور 6 أحرف على الأقل';return}
  if(a!==b){er.textContent='التأكيد غير مطابق';return}
  try{const t=await token();const r=await fetch(CFG.url+'/auth/v1/user',{method:'PUT',headers:{apikey:CFG.key,Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({password:a})});
   if(!r.ok)throw new Error('خطأ '+r.status);
   $('#cp1').value='';$('#cp2').value='';toast('تم تغيير كلمة المرور')}catch(e){er.textContent='تعذر: '+e.message}},
 toggstaff:async id=>{const p=(S.profiles||[]).find(x=>x.id===id);if(!p)return;
  try{await api('/rest/v1/ln_profiles?id=eq.'+id,{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({approved:!p.approved})});S.profiles=S.profiles.map(x=>x.id===id?{...x,approved:!p.approved}:x);await metaSet('profiles',S.profiles);render();toast(p.approved?'تم الإيقاف':'تم التفعيل')}catch(e){toast('تعذر: '+e.message)}},
 passreset:id=>{const p=(S.profiles||[]).find(x=>x.id===id);if(!p)return;
  sheet(`<h2><span>تعيين كلمة مرور — ${E(p.name||p.email)}</span><button class="x" data-act="close">✕</button></h2>
  ${field('np1','كلمة المرور الجديدة',`<input type="text" id="np1" dir="ltr" placeholder="6 أحرف على الأقل">`)}
  <div class="err" id="npErr"></div><button class="btn" style="width:100%" data-act="dosetpass" data-id="${p.id}">حفظ كلمة المرور</button>`)},
 dosetpass:async id=>{const pw=$('#np1').value,er=$('#npErr');er.textContent='';
  if(pw.length<6){er.textContent='كلمة المرور 6 أحرف على الأقل';return}
  try{await api('/rest/v1/rpc/ln_set_password',{method:'POST',body:JSON.stringify({p_user:id,p_pass:pw})});closeSheet();toast('تم تغيير كلمة المرور')}catch(e){er.textContent='تعذر: '+e.message}},
 addpkg:()=>{S.cfg.pkg=[...(S.cfg.pkg||DEFPKG),{name:'باقة جديدة',price:0}];saveRec('setting','cfg',S.cfg).then(()=>render())},
 delpkg:i=>{S.cfg.pkg=(S.cfg.pkg||DEFPKG).filter((_,x)=>String(x)!==String(i));saveRec('setting','cfg',S.cfg).then(()=>render())},
 savepkg:()=>{const names=$$('[data-pk="n"]'),prices=$$('[data-pk="p"]');S.cfg.pkg=names.map((n,i)=>({name:n.value.trim(),price:+prices[i].value||0})).filter(p=>p.name);saveRec('setting','cfg',S.cfg).then(()=>{render();toast('تم حفظ الباقات')})},
 backup:async()=>{const all=await prom(tx('recs').getAll());const b=new Blob([JSON.stringify({app:'mblines',v:1,at:Date.now(),recs:all})],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='MB-Lines-'+today()+'.json';a.click();toast('تم التنزيل')},
 logout:()=>logout(),
 sync:()=>{sync();toast('جارٍ المزامنة')}
};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="tel:"],a[href^="https://wa.me"]');if(a)e.stopPropagation()},true);
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-act]');if(!t)return;
 const act=t.dataset.act;const fn=ACT[act];if(!fn)return;
 e.preventDefault();e.stopPropagation();
 fn(t.dataset.id,t.dataset.v,t.dataset.slot,t.dataset);
});
document.addEventListener('change',e=>{
 if(e.target.id==='restF'&&e.target.files[0])restore(e.target.files[0]);
});
async function restore(f){
 try{const j=JSON.parse(await f.text());if(j.app!=='mblines')throw 0;
  if(!confirm('استعادة '+j.recs.length+' سجل؟'))return;
  for(const r of j.recs){const o=await dbGet(r.id);if(!o||o.updated_at<r.updated_at){r.dirty=1;await dbPut(r)}}
  await loadAll();render();toast('تمت الاستعادة')}catch(e){toast('ملف غير صالح')}
}
function compress(file){return new Promise(res=>{
 const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const m=1400,k=Math.min(1,m/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.72))};im.onerror=()=>res(null);im.src=rd.result};rd.onerror=()=>res(null);rd.readAsDataURL(file)})}

/* ---------- demo seed (preview only) ---------- */
async function seedDemo(){
 const mk=(n,m,l,pkg,price,area,st,at)=>({id:'c'+Math.random().toString(36).slice(2,6),kind:'client',owner:'local',data:{name:n,mobile:m,landline:l,pkg,price,area,status:st,subAt:st==='subscribed'?at:null,notes:'',createdAt:Date.now()}});
 const list=[
  mk('أحمد سعيد عبد الحميد','01012345678','0223456789','باقة 140',550,'برشوم الكبرى','subscribed','2026-11-12'),
  mk('محمود إبراهيم حسن','01198765432','0223456700','باقة 70',450,'برشوم — بجوار المسجد','subscribed','2026-11-20'),
  mk('سيد عبد الله محمد','01234567890','','باقة 240',750,'كفر برشوم','interested',''),
  mk('إيمان فتحي السيد','01098761234','0223456711','باقة 140',550,'برشوم الكبرى','contacted',''),
  mk('مصطفى كمال الدين','01555123456','','باقة 70',450,'عزبة النصر','new',''),
  mk('هالة محمود عبد العزيز','01011223344','0223456722','باقة 140',550,'برشوم — شارع الجامع','subscribed','2026-12-01'),
  mk('كريم أنور صبري','01099887766','','باقة 240',750,'منشأة كرولس','refused',''),
  mk('نادية رجب علي','01122334455','0223456733','باقة 70',450,'برشوم الكبرى','subscribed','2026-12-03')];
 const IDs=['c1','c2','c3','c4','c5','c6','c7','c8'];list.forEach((c,i)=>c.id=IDs[i]);
 for(const c of list)await saveRec('client',c.id,c.data);
 const c1=list[0].id,c2=list[1].id,c3=list[2].id,c4=list[3].id;
 await saveRec('upd',uid(),{clientId:c1,kind:'install',text:'تم تركيب الخط وتفعيل الباقة، العميل مبسوط من السرعة',at:Date.now()-3600e3*5,by:'local'});
 await saveRec('upd',uid(),{clientId:c1,kind:'call',text:'اتصلت بيه للتأكيد على الدفع الشهري، قال هيحول أول الشهر',at:Date.now()-3600e3*30,by:'p2'});
 await saveRec('upd',uid(),{clientId:c2,kind:'visit',text:'زيارة للمعاينة، التغطية ممتازة ووافق على الباقة',at:Date.now()-3600e3*8,by:'local'});
 await saveRec('upd',uid(),{clientId:c4,kind:'call',text:'مشغولة دلوقتي، طلبت الاتصال بعد العصر',at:Date.now()-3600e3*2,by:'local'});
 await saveRec('task',uid(),{title:'تركيب خط — مصطفى كمال',clientId:c3,due:today(),notes:'العميل مستعجل، يفضل قبل الظهر',status:'open',by:'local',assignee:'local'},{assignee:'local'});
 await saveRec('task',uid(),{title:'متابعة دفع شهر ديسمبر',clientId:c1,due:addD(today(),2),notes:'',status:'open',by:'p2',assignee:'p2'},{assignee:'p2'});
 await saveRec('task',uid(),{title:'رد على استفسار التغطية في كفر برشوم',clientId:null,due:addD(today(),-1),notes:'٣ عملاء سألوا',status:'open',by:'local',assignee:'local'},{assignee:'local'});
 await saveRec('task',uid(),{title:'تصوير البطاقة للعميل الجديد',clientId:c4,due:today(),notes:'',status:'done',by:'local',assignee:'local'},{assignee:'local'});
 await saveRec('pay',uid(),{clientId:c1,item:'اشتراك شهري',amount:550,date:today(),note:'',at:Date.now()-3600e3*6,by:'local'});
 await saveRec('pay',uid(),{clientId:c1,item:'تركيب',amount:150,date:addD(today(),-20),note:'',at:Date.now()-3600e3*80,by:'local'});
 await saveRec('pay',uid(),{clientId:c2,item:'اشتراك شهري',amount:450,date:today(),note:'',at:Date.now()-3600e3*9,by:'p2'});
 await saveRec('pay',uid(),{clientId:list[5].id,item:'اشتراك شهري',amount:550,date:today(),note:'',at:Date.now()-3600e3*20,by:'local'});
 await saveRec('pay',uid(),{clientId:list[7].id,item:'اشتراك شهري',amount:450,date:today(),note:'',at:Date.now()-3600e3*4,by:'local'});
 const im=await demoImg();
 for(const [id,slot] of [[c1,'idf'],[c1,'router'],[c2,'idb']])await saveRec('file',uid(),{clientId:id,slot,name:slot+'.jpg',type:'image/jpeg',data:im,at:Date.now(),by:'local'});
}
function demoImg(){
 const c=document.createElement('canvas');c.width=800;c.height=520;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,800,520);g.addColorStop(0,'#dfe9f7');g.addColorStop(1,'#b9cde8');x.fillStyle=g;x.fillRect(0,0,800,520);
 x.fillStyle='#0b3d91';x.font='bold 44px Tajawal, Arial';x.textAlign='center';x.fillText('صورة توضيحية',400,250);
 x.fillStyle='#5d6f91';x.font='26px Tajawal, Arial';x.fillText('تظهر هنا صورة البطاقة أو الراوتر',400,300);
 return c.toDataURL('image/jpeg',.7);
}
