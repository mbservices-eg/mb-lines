'use strict';
/* MB Lines — core: config, storage, auth, sync */
const CFG={url:'https://sqxhttkblxkwvxckniev.supabase.co',key:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNxeGh0dGtibHhrd3Z4Y2tuaWV2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MzQ3MDcsImV4cCI6MjExMTMxMDcwN30.mdCY56cK6M_eD9OGzvT7lCJOQj5jFrTyVR5M92DnBUw',admin:'mrbasem2781989@gmail.com',cloud:true};
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,9);
const p2=n=>String(n).padStart(2,'0');
const dstr=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const pd=s=>{const[a,b,c]=String(s).split('-').map(Number);return new Date(a,b-1,c)};
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return dstr(d)};
const today=()=>dstr(new Date());
const MONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const fmtD=s=>{if(!s)return'';const d=pd(s);return d.getDate()+' '+MONTHS[d.getMonth()]+' '+d.getFullYear()};
const fmtDs=s=>{if(!s)return'';const d=pd(s);return d.getDate()+' '+MONTHS[d.getMonth()]};
const fmtTs=ms=>{if(!ms)return'';const d=new Date(+ms);const t=today()===dstr(d)?'اليوم':fmtDs(dstr(d));return t+' · '+p2(d.getHours())+':'+p2(d.getMinutes())};
const normPh=p=>String(p||'').replace(/[^\d]/g,'').replace(/^0020/,'').replace(/^20/,'').replace(/^0/,'');
const waNum=p=>{let n=String(p||'').replace(/\D/g,'');if(!n)return '';if(n.startsWith('00'))n=n.slice(2);if(n.startsWith('20'))return n;if(n.startsWith('0'))return '20'+n.slice(1);if(n.length===10&&n.startsWith('1'))return '20'+n;return n};

/* ---------- lookups ---------- */
const STATUS={new:['جديد','b-new'],contacted:['تم التواصل','b-doing'],interested:['مهتم','b-paused'],switching:['قيد التحويل','b-paused'],subscribed:['مشترك','b-done'],refused:['رفض','b-late']};
const UPDK={call:'مكالمة',visit:'زيارة',offer:'نزله عرض',docs:'ورق ومستندات',transfer:'طلب تحويل',we_ok:'موافقة وى',we_cancel:'إلغاء وى',transferred:'تم التحويل',orange:'تفعيل أورنج',install:'تركيب',activate:'تفعيل',pay:'دفع',note:'ملاحظة',other:'أخرى',
 edit:'تعديل بيانات',newclient:'عميل جديد',cancel_offer:'نزل العرض',cancel_wait:'في انتظار الإلغاء',cancel_code:'في انتظار كود الإلغاء',cancel_done:'تم الإلغاء'};
/* اللي بيتعرض في قائمة «تحديث جديد» بس — مراحل الإلغاء بتتسجل من مسار الإلغاء نفسه */
const PICKK=Object.keys(UPDK).filter(k=>k.indexOf('cancel_')!==0&&k!=='edit'&&k!=='newclient');
const DEFPKG=[{name:'200 جيجا',price:211},{name:'250 جيجا',price:252},{name:'300 جيجا',price:294},{name:'500 جيجا',price:422},{name:'750 جيجا',price:591}];

/* ---------- storage ---------- */
let DB=null;
const PKGV='orange-dec26-a';
const S={user:null,mode:'local',clients:new Map(),tasks:new Map(),files:new Map(),upds:new Map(),pays:new Map(),profiles:[],set:{},cfg:{pkg:DEFPKG,pkgv:PKGV,center:'مركز إم بي للخدمات الإلكترونية',phone:'01286500130'},view:'home',sync:'idle',lastSync:0,last:0,clientQ:'',cFilter:'all',taskFilter:'open',curClient:null,dirtyRender:false,notifSeen:0};
const MEM=/[?&]mem=1/.test(location.search);const MDB={recs:new Map(),meta:new Map()};
function openDB(name){if(MEM)return Promise.resolve({});return new Promise((res,rej)=>{const r=indexedDB.open(name,1);r.onupgradeneeded=()=>{const d=r.result;const s=d.createObjectStore('recs',{keyPath:'id'});s.createIndex('kind','kind');d.createObjectStore('meta',{keyPath:'k'})};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
const tx=(st,mode='readonly')=>DB.transaction(st,mode).objectStore(st);
const prom=r=>new Promise((res,rej)=>{r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const dbPut=rec=>MEM?(MDB.recs.set(rec.id,rec),Promise.resolve(rec)):prom(tx('recs','readwrite').put(rec));
const dbGet=id=>MEM?Promise.resolve(MDB.recs.get(id)):prom(tx('recs').get(id));
const dbKind=k=>MEM?Promise.resolve([...MDB.recs.values()].filter(r=>r.kind===k)):prom(tx('recs').index('kind').getAll(k));
const metaGet=async k=>MEM?MDB.meta.get(k):(r=>r?r.v:undefined)(await prom(tx('meta').get(k)));
const metaSet=(k,v)=>MEM?(MDB.meta.set(k,v),Promise.resolve()):prom(tx('meta','readwrite').put({k,v}));
function putIn(kind,rec){
 if(kind==='client'){rec.deleted?S.clients.delete(rec.id):S.clients.set(rec.id,rec)}
 else if(kind==='task'){rec.deleted?S.tasks.delete(rec.id):S.tasks.set(rec.id,rec)}
 else if(kind==='file'){rec.deleted?S.files.delete(rec.id):S.files.set(rec.id,rec)}
 else if(kind==='upd'){rec.deleted?S.upds.delete(rec.id):S.upds.set(rec.id,rec)}
 else if(kind==='pay'){rec.deleted?S.pays.delete(rec.id):S.pays.set(rec.id,rec)}
}
async function loadAll(){
 S.clients.clear();S.tasks.clear();S.files.clear();S.upds.clear();S.pays.clear();
 for(const r of await dbKind('client'))if(!r.deleted)S.clients.set(r.id,r);
 for(const r of await dbKind('task'))if(!r.deleted)S.tasks.set(r.id,r);
 for(const r of await dbKind('file'))if(!r.deleted)S.files.set(r.id,r);
 for(const r of await dbKind('upd'))if(!r.deleted)S.upds.set(r.id,r);
 for(const r of await dbKind('pay'))if(!r.deleted)S.pays.set(r.id,r);
 {const st=await dbGet('appset');S.set=(st&&!st.deleted)?(st.data||{}):{}}
 {const c=await dbGet('cfg');if(c&&c.data)Object.assign(S.cfg,c.data)}
 if(S.cfg.pkgv!==PKGV){S.cfg.pkg=DEFPKG.map(p=>({...p}));S.cfg.phone='01286500130';S.cfg.pkgv=PKGV}
 S.profiles=(await metaGet('profiles'))||[];S.lastSync=(await metaGet('lastSync'))||0;S.last=(await metaGet('last'))||0;
 {const ns=await metaGet('notif:'+(S.user?S.user.id:'local'));S.notifSeen=(ns===undefined||ns===null)?Date.now():ns}
}
/* ---------- records ---------- */
async function saveRec(kind,id,data,extra={}){
 const old=await dbGet(id);
 const rec={id,kind,owner:old?old.owner:(S.user?S.user.id:'local'),assignee:extra.assignee!==undefined?extra.assignee:(old?old.assignee:null),data,updated_at:Math.max(Date.now(),(old?old.updated_at:0)+1),deleted:!!extra.deleted,dirty:1};
 await dbPut(rec);putIn(kind,rec);
 if(kind==='setting')S.set=rec.deleted?{}:data;
 scheduleSync();return rec;
}
const delRec=async rec=>{await saveRec(rec.kind,rec.id,rec.data,{deleted:true,assignee:rec.assignee})};
const clients=()=>[...S.clients.values()].sort((a,b)=>String(a.data.name||'').localeCompare(String(b.data.name||''),'ar'));
const subs=()=>clients().filter(c=>c.data.status==='subscribed');
const tasksOf=id=>[...S.tasks.values()].filter(t=>t.data.clientId===id);
const updsOf=id=>[...S.upds.values()].filter(u=>u.data.clientId===id).sort((a,b)=>(b.data.at||0)-(a.data.at||0));
const filesOf=id=>[...S.files.values()].filter(f=>f.data.clientId===id);
const paysOf=id=>[...S.pays.values()].filter(p=>p.data.clientId===id).sort((a,b)=>(b.data.at||0)-(a.data.at||0));
const payTotal=id=>paysOf(id).reduce((a,p)=>a+(+p.data.amount||0),0);
const monthStart=()=>{const d=new Date();return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-01'};
const paidThisMonth=id=>paysOf(id).filter(p=>String(p.data.date||'').slice(0,7)===today().slice(0,7)).reduce((a,p)=>a+(+p.data.amount||0),0);
const paysThisMonth=()=>[...S.pays.values()].filter(p=>String(p.data.date||'').slice(0,7)===today().slice(0,7));
const fileSlot=(id,slot)=>filesOf(id).find(f=>f.data.slot===slot)||null;
const openTasks=()=>[...S.tasks.values()].filter(t=>t.data.status!=='done').sort((a,b)=>String(a.data.due||'9999').localeCompare(String(b.data.due||'9999')));
const staffName=id=>{if(!id)return'';if(S.user&&id===S.user.id)return S.user.name||S.user.username||'أنا';const p=(S.profiles||[]).find(x=>x.id===id);return p?(p.name||p.email):'موظف'};
const myName=()=>S.user?(S.user.name||S.user.username||'أنا'):'أنا';
const isAdmin=()=>!!(S.user&&S.user.role==='admin');

/* ---------- auth ---------- */
function getSession(){try{return JSON.parse(localStorage.getItem('mbl_session'))}catch(e){return null}}
function setSession(s){s?localStorage.setItem('mbl_session',JSON.stringify(s)):localStorage.removeItem('mbl_session')}
async function authCall(path,body){const r=await fetch(CFG.url+'/auth/v1/'+path,{method:'POST',headers:{apikey:CFG.key,'Content-Type':'application/json'},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error_description||j.msg||j.message||('خطأ '+r.status));return j}
function mkSession(j){return{access:j.access_token,refresh:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000,user:{id:j.user.id,email:(j.user.email||'').toLowerCase(),name:(j.user.user_metadata&&j.user.user_metadata.name)||''}}}
async function token(){const s=getSession();if(!s)throw new Error('no session');
 if(s.exp-Date.now()<90000&&navigator.onLine){try{const j=await authCall('token?grant_type=refresh_token',{refresh_token:s.refresh});const n=mkSession(j);setSession(n);return n.access}catch(e){throw e}}
 return s.access}
async function api(path,opt={}){const t=await token();const r=await fetch(CFG.url+path,{...opt,headers:{apikey:CFG.key,Authorization:'Bearer '+t,'Content-Type':'application/json',...(opt.headers||{})}});
 if(!r.ok){const x=await r.text();throw new Error(r.status+' '+x.slice(0,200))}
 const tt=await r.text();return tt?JSON.parse(tt):null}

/* ---------- sync ---------- */
let syncT=null,syncing=false;
function scheduleSync(){if(S.mode!=='cloud')return;clearTimeout(syncT);syncT=setTimeout(sync,800)}
async function sync(){
 if(S.mode!=='cloud'||syncing||!S.user)return;
 if(!navigator.onLine){S.sync='off';paintSync();return}
 syncing=true;S.sync='busy';paintSync();
 try{
  let dirty=(await prom(tx('recs').getAll())).filter(r=>r.dirty&&r.kind!=='file').concat((await prom(tx('recs').getAll())).filter(r=>r.dirty&&r.kind==='file'));
  let conflict=false;
  if(dirty.length){
   const ids=dirty.map(r=>r.id);
   const srv=await api('/rest/v1/ln_records?select=id,updated_at&id=in.('+ids.map(encodeURIComponent).join(',')+')');
   const sm=new Map((srv||[]).map(r=>[r.id,r.updated_at]));
   const newer=ids.filter(id=>sm.has(id)&&sm.get(id)>((dirty.find(r=>r.id===id)||{}).updated_at||0));
   if(newer.length){const rows=await api('/rest/v1/ln_records?select=*&id=in.('+newer.map(encodeURIComponent).join(',')+')');
    for(const r of rows||[])await dbPut({...r,dirty:0});conflict=true}
   dirty=dirty.filter(r=>!newer.includes(r.id))}
  const B=4;
  for(let i=0;i<dirty.length;i+=B){const b=dirty.slice(i,i+B);
   await api('/rest/v1/ln_records?on_conflict=id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(b.map(r=>({id:r.id,kind:r.kind,owner:r.owner,assignee:r.assignee||null,data:r.data,updated_at:r.updated_at,deleted:!!r.deleted})))});
   for(const r of b){const cur=await dbGet(r.id);if(cur&&cur.updated_at===r.updated_at){cur.dirty=0;await dbPut(cur)}}}
  let last=S.last||0,changed=false;
  for(let n=0;n<40;n++){
   const rows=await api('/rest/v1/ln_records?updated_at=gte.'+last+'&order=updated_at.asc&limit=300');
   if(!rows||!rows.length)break;
   for(const r of rows){const loc=await dbGet(r.id);
    if(loc&&loc.dirty&&loc.updated_at>r.updated_at)continue;
    if(loc&&!loc.dirty&&loc.updated_at===r.updated_at)continue;
    await dbPut({...r,dirty:0});changed=true}
   const mx=rows[rows.length-1].updated_at;if(mx<=last)break;last=mx;if(rows.length<300)break}
  S.last=last;await metaSet('last',last);
  try{const pr=await api('/rest/v1/ln_profiles?select=*');S.profiles=pr||[];await metaSet('profiles',S.profiles)}catch(e){}
  if(changed||conflict)await loadAll();
  S.sync='ok';S.lastSync=Date.now();await metaSet('lastSync',S.lastSync);
  if(changed&&typeof onDataChanged==='function')onDataChanged();
 }catch(e){console.warn('sync',e);S.sync=navigator.onLine?'err':'off';S.syncErr=String(e.message||e)}
 syncing=false;paintSync()}
function paintSync(){const el=$('#syncb');if(!el)return;
 if(S.mode!=='cloud'){el.innerHTML='<span class="dot off"></span>على هذا الجهاز';return}
 const m={ok:['ok','متزامن'],busy:['off','جارٍ المزامنة…'],off:['off','بدون إنترنت'],err:['err','تعذرت المزامنة'],idle:['off','—']}[S.sync]||['off','—'];
 el.innerHTML='<span class="dot '+m[0]+'"></span>'+m[1]}
window.addEventListener('online',()=>sync());window.addEventListener('offline',()=>{S.sync='off';paintSync()});
setInterval(()=>{if(S.mode==='cloud')sync()},30000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&S.mode==='cloud')sync()});
