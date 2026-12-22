/* Where the shared data comes from: a Firebase Realtime Database, opened with one lab password.
   Settings are in config.js. SETUP.md explains how to get them. */
const LAB={hosted:true,async connect(){
const EMAIL='lab@lab-map.example',cfg=window.LAB_CONFIG||{},el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e},logo=()=>document.querySelector('.logo').cloneNode(true);
const gate=el('div',{id:'gate'});
if(!cfg.apiKey||!cfg.databaseURL){gate.append(el('div',{className:'setup'},logo(),el('h2',{textContent:'Almost ready'}),el('p',{textContent:'The page works, but it is not connected to a database yet. Open SETUP.md in this repository and follow it to fill in config.js.'}),el('p',{className:'note',textContent:'Missing: '+['apiKey','databaseURL'].filter(k=>!cfg[k]).join(' and ')+'.'})));document.body.append(gate);throw Error('Not set up yet. See SETUP.md.')}
const load=s=>new Promise((r,j)=>document.head.append(el('script',{src:s,onload:r,onerror:()=>j(Error('Part of the page did not load. Check your connection and reload.'))})));
if(!window.firebase)for(const n of['app','auth','database'])await load(`https://cdn.jsdelivr.net/npm/firebase@10.14.1/firebase-${n}-compat.js`);
firebase.initializeApp(cfg);const auth=firebase.auth(),rt=firebase.database();
const ls={get(k){try{return localStorage.getItem('lab-map-'+k)}catch{return null}},set(k,v){try{localStorage.setItem('lab-map-'+k,v)}catch{}}};
let id=ls.get('id');if(!id){id='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);ls.set('id',id)}
let name=ls.get('name')||'',who=await new Promise(r=>{const u=auth.onAuthStateChanged(x=>{u();r(x)})});
if(!who||!name){await new Promise(done=>{const nm=el('input',{id:'g-name',autocomplete:'name',value:name,maxLength:40,required:true}),pw=el('input',{id:'g-pass',type:'password',autocomplete:'current-password',required:true}),er=el('p',{className:'er'}),b=el('button',{className:'main',textContent:'Open the lab'});er.setAttribute('role','alert');
 const f=el('form',{},logo(),el('h2',{textContent:'Lab map and reagents'}),el('p',{className:'note',textContent:'Enter your name and the password your lab shares.'}),el('label',{},'Your name',nm),el('label',{hidden:!!who},'Lab password',pw),er,b);pw.required=!who;
 f.onsubmit=async e=>{e.preventDefault();b.disabled=true;er.textContent='';try{if(!who)who=(await auth.signInWithEmailAndPassword(EMAIL,pw.value)).user;name=nm.value.trim();ls.set('name',name);gate.remove();done()}catch(x){er.textContent=/network/.test(x.code)?'No connection. Try again.':/too-many/.test(x.code)?'Too many tries. Wait a few minutes.':/operation-not-allowed|configuration-not-found/.test(x.code)?'Password sign-in is not switched on in Firebase yet. See SETUP.md, step 2.':'That password is not right.';pw.value='';pw.focus()}b.disabled=false};
 gate.append(f);document.body.append(gate);(name?pw:nm).focus()})}
const fail=e=>({code:/permission/i.test(e?.code||e?.message)?'invalid_argument':'unavailable',message:e?.message||''}),wrap=p=>p.catch(e=>{throw fail(e)});
const clean=o=>JSON.parse(JSON.stringify(o)),snap=(k,v)=>({id:k,exists:v!=null,data:()=>v,metadata:{fromCache:false,hasPendingWrites:false}});
const doc=path=>{const r=rt.ref(path);return{set:d=>wrap(r.set(clean(d))),update:d=>wrap(r.update(clean(d))),delete:()=>wrap(r.remove()),onSnapshot(f,e){const h=s=>f(snap(s.key,s.val()));r.on('value',h,x=>e?.(fail(x)));return()=>r.off('value',h)}}};
/* child events are gathered so a long list arrives as one update */
const collection=path=>({onSnapshot(f,e){const r=rt.ref(path);let ch=[],t=0,first=true,dead=false;const go=()=>{t=0;const c=ch;ch=[];f({docChanges:()=>c,metadata:{fromCache:false}})},add=type=>s=>{ch.push({type,doc:snap(s.key,s.val())});if(!first&&!t)t=setTimeout(go,30)},no=x=>{if(!dead){dead=true;e?.(fail(x))}};r.on('child_added',add('added'),no);r.on('child_changed',add('modified'),no);r.on('child_removed',add('removed'),no);r.once('value',()=>{first=false;go()},no);return()=>r.off()}});
/* people: a name per browser, and who is here now */
const HUE=['#0e5d67','#b4540a','#6a3fb5','#1d6fb8','#a3275e','#3f7a1f','#8a5a00','#4a5568'],hue=i=>HUE[[...i].reduce((a,c)=>(a*31+c.charCodeAt(0))%997,7)%8],names={};
const face=i=>{const n=(names[i]||'?').trim().split(/\s+/).map(w=>[...w][0]||'').slice(0,2).join('').toUpperCase().replace(/[<>&"']/g,'');return'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="${hue(i)}"/><text x="20" y="26" font-family="sans-serif" font-size="16" font-weight="600" fill="#fff" text-anchor="middle">${n}</text></svg>`)};
const prof=i=>({id:i,name:names[i]||'',color:hue(i),avatarUrl:face(i),isMe:i===id});
await wrap(rt.ref('people/'+id).set({name})).catch(()=>{});await new Promise(r=>{const o=setTimeout(r,6000);rt.ref('people').on('value',s=>{const v=s.val()||{};for(const k in v)names[k]=String(v[k]?.name||'').slice(0,40);clearTimeout(o);r()},()=>{clearTimeout(o);r()})});names[id]=name;
const peer=id+'-'+Math.random().toString(36).slice(2,7),me=rt.ref('presence/'+peer),mine={},H=[];let all=[],pt=0;
rt.ref('.info/connected').on('value',s=>{LAB.online?.(!!s.val());if(s.val()){me.onDisconnect().remove();me.set({by:id,p:clean(mine)}).catch(()=>{})}});
rt.ref('presence').on('value',s=>{const v=s.val()||{};all=Object.keys(v).map(k=>({peer:k,by:v[k].by||null,isMe:v[k].by===id,sameTab:k===peer,kind:'viewer',presence:v[k].p||{}}));H.forEach(f=>f({peers:all}))},()=>{});
const room={peers:()=>all,onPeers(f){H.push(f);f({peers:all})},async presence(p){for(const k in p)p[k]==null?delete mine[k]:mine[k]=p[k];if(!pt)pt=setTimeout(()=>{pt=0;me.set({by:id,p:clean(mine)}).catch(()=>{})},90)}};
addEventListener('pagehide',()=>me.remove().catch(()=>{}));addEventListener('pageshow',e=>{if(e.persisted)me.set({by:id,p:clean(mine)}).catch(()=>{})});
LAB.signOut=async()=>{await me.remove().catch(()=>{});await auth.signOut();ls.set('name','');location.reload()};
return{db:{doc,collection},user:{me:async()=>prof(id),profiles:async a=>Object.fromEntries(a.map(i=>[i,prof(i)]))},me:prof(id),write:true,room,downloads:{async save({filename,data}){const u=URL.createObjectURL(data instanceof Blob?data:new Blob([data])),a=el('a',{href:u,download:filename});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}}}}};
