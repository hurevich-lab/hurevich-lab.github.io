/* Where the shared data comes from: a Supabase database, opened with one lab password.
   Settings are in config.js. SETUP.md explains how to get them. */
const LAB={hosted:true,async connect(){
const EMAIL='lab@lab-map.example',cfg=window.LAB_CONFIG||{},el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e},logo=()=>document.querySelector('.logo').cloneNode(true),wait=ms=>new Promise(r=>setTimeout(r,ms));
const gate=el('div',{id:'gate'});
if(!cfg.url||!cfg.publishableKey){gate.append(el('div',{className:'setup'},logo(),el('h2',{textContent:'Almost ready'}),el('p',{textContent:'The page works, but it is not connected to a database yet. SETUP.md in the repository explains how to fill in config.js.'})));document.body.append(gate);throw Error('Not set up yet. See SETUP.md.')}
if(!window.supabase)await new Promise((r,j)=>document.head.append(el('script',{src:'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/dist/umd/supabase.js',onload:r,onerror:()=>j(Error('Part of the page did not load. Check your connection and reload.'))})));
const sb=supabase.createClient(cfg.url,cfg.publishableKey);
const ls={get(k){try{return localStorage.getItem('lab-map-'+k)}catch{return null}},set(k,v){try{localStorage.setItem('lab-map-'+k,v)}catch{}}};
let id=ls.get('id');if(!id){id='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);ls.set('id',id)}
let name=ls.get('name')||'',who=(await sb.auth.getSession()).data.session;
if(!who||!name)await new Promise(done=>{const nm=el('input',{id:'g-name',autocomplete:'name',value:name,maxLength:40,required:true}),pw=el('input',{id:'g-pass',type:'password',autocomplete:'current-password',required:!who}),er=el('p',{className:'er'}),b=el('button',{className:'main',textContent:'Open the lab'});er.setAttribute('role','alert');
 const f=el('form',{},logo(),el('h2',{textContent:'Lab map and reagents'}),el('p',{className:'note',textContent:'Enter your name and the password your lab shares.'}),el('label',{},'Your name',nm),el('label',{hidden:!!who},'Lab password',pw),er,b);
 f.onsubmit=async e=>{e.preventDefault();b.disabled=true;er.textContent='';let x=null;if(!who)try{const r=await sb.auth.signInWithPassword({email:EMAIL,password:pw.value});x=r.error;who=r.data?.session}catch(y){x=y}
  if(x){er.textContent=x.status===429?'Too many tries. Wait a few minutes.':x.code==='invalid_credentials'?'That password is not right.':'Could not reach the lab database. If this lasts, it may be paused: the owner can restart it in Supabase.';pw.value='';pw.focus();b.disabled=false;return}
  name=nm.value.trim();ls.set('name',name);gate.remove();done()};
 gate.append(f);document.body.append(gate);(name?pw:nm).focus()});
/* one local copy of everything, kept current by the database */
const docs=new Map(),subs=new Set();let last='1970-01-01T00:00:00Z',buf=[],bt=0,ready=false,online=true;
const parent=p=>p.slice(0,p.lastIndexOf('/')),leaf=p=>p.slice(p.lastIndexOf('/')+1),snap=(p,v)=>({id:leaf(p),exists:v!=null,data:()=>v,metadata:{fromCache:false,hasPendingWrites:false}});
function got(r){const o=docs.get(r.path);if(o&&o.t>=r.updated_at)return;docs.set(r.path,{d:r.data,t:r.updated_at});if(r.updated_at>last)last=r.updated_at;if(!ready)return;buf.push(r.path);if(!bt)bt=setTimeout(()=>{bt=0;const b=[...new Set(buf)];buf=[];for(const s of subs)s(b)},30)}
const iso=r=>({...r,updated_at:new Date(r.updated_at).toISOString().replace('Z','')+(/\.\d{3}(\d+)/.exec(r.updated_at)?.[1]||'').slice(0,3).padEnd(3,'0')+'Z'});
async function pull(since){for(let from=0;;from+=1000){let q=sb.from('lab_docs').select('path,data,updated_at').order('path').range(from,from+999);if(since)q=q.gte('updated_at',since);const{data,error}=await q;if(error)throw error;data.forEach(r=>got(iso(r)));if(data.length<1000)return}}
const setOnline=v=>{if(v!==online){online=v;LAB.online?.(v)}};
async function catchUp(){try{await pull(new Date(Date.parse(last.slice(0,23)+'Z')-30000).toISOString());setOnline(true)}catch{setOnline(false);setTimeout(catchUp,5000)}}
try{await pull()}catch(e){if(/JWT|permission/i.test(e.message)){await sb.auth.signOut();location.reload()}throw Error('The lab database did not answer. If this lasts, it may be paused: the owner can restart it in Supabase.')}ready=true;
/* a write waits for the connection to come back; only a refusal is given up */
async function save(p,patch,whole){for(let n=0;;n++){let r;try{r=await sb.rpc('lab_save',{p,patch,whole})}catch(e){r={error:e}}if(!r.error){setOnline(true);const row=Array.isArray(r.data)?r.data[0]:r.data;if(row?.path)got(iso(row));return}const c=String(r.error.code||'');if(/^(42|23|22|PGRST[23])/.test(c))throw{code:'invalid_argument',message:r.error.message};if(n>1)setOnline(false);await wait(Math.min(15000,1000*2**n))}}
const clean=o=>JSON.parse(JSON.stringify(o)),doc=p=>({set:d=>save(p,clean(d),true),update:d=>save(p,clean(d),false),onSnapshot(f){const h=b=>{if(!b||b.includes(p))f(snap(p,docs.get(p)?.d))};subs.add(h);setTimeout(h,0);return()=>subs.delete(h)}});
const collection=c=>({onSnapshot(f){const h=b=>{const L=(b||[...docs.keys()]).filter(p=>parent(p)===c);if(L.length||!b)f({docChanges:()=>L.map(p=>({type:'modified',doc:snap(p,docs.get(p).d)})),metadata:{fromCache:false}})};subs.add(h);setTimeout(h,0);return()=>subs.delete(h)}});
/* people: a name per browser, and who is here now */
const HUE=['#0e5d67','#b4540a','#6a3fb5','#1d6fb8','#a3275e','#3f7a1f','#8a5a00','#4a5568'],hue=i=>HUE[[...String(i)].reduce((a,c)=>(a*31+c.charCodeAt(0))%997,7)%8],here={},nameOf=i=>String(i===id?name:here[i]||docs.get('people/'+i)?.d?.name||'').slice(0,40);
const face=i=>{const n=(nameOf(i)||'?').trim().split(/\s+/).map(w=>[...w][0]||'').slice(0,2).join('').toUpperCase().replace(/[<>&"']/g,'');return'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="${hue(i)}"/><text x="20" y="26" font-family="sans-serif" font-size="16" font-weight="600" fill="#fff" text-anchor="middle">${n}</text></svg>`)};
const prof=i=>({id:i,name:nameOf(i),color:hue(i),avatarUrl:face(i),isMe:i===id});if(docs.get('people/'+id)?.d?.name!==name)save('people/'+id,{name},true).catch(()=>{});
await sb.realtime.setAuth?.();
sb.channel('lab-docs').on('postgres_changes',{event:'*',schema:'public',table:'lab_docs'},m=>{if(m.new?.path)got(iso(m.new))}).subscribe(s=>{if(s==='SUBSCRIBED')catchUp();else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT')setOnline(false)});
const peer=id+'-'+Math.random().toString(36).slice(2,7),mine={},H=[];let all=[],pt=0,up=false;
const ch=sb.channel('lab-room',{config:{private:true,presence:{key:peer}}}),tell=()=>up&&ch.track({by:id,name,p:clean(mine)}).catch?.(()=>{});
ch.on('presence',{event:'sync'},()=>{const s=ch.presenceState();all=Object.keys(s).map(k=>{const v=s[k][s[k].length-1]||{},by=v.by?String(v.by):null;if(by&&v.name)here[by]=v.name;return{peer:k,by,isMe:by===id,sameTab:k===peer,kind:'viewer',presence:v.p&&typeof v.p==='object'?v.p:{}}});H.forEach(f=>f({peers:all}))}).subscribe(s=>{up=s==='SUBSCRIBED';if(up)tell()});
addEventListener('offline',()=>setOnline(false));addEventListener('online',catchUp);document.addEventListener('visibilitychange',()=>{if(!document.hidden)catchUp()});setInterval(()=>{if(!document.hidden)catchUp()},60000);
const room={peers:()=>all,onPeers(f){H.push(f);f({peers:all})},async presence(p){for(const k in p)p[k]==null?delete mine[k]:mine[k]=p[k];if(!pt)pt=setTimeout(()=>{pt=0;tell()},200)}};
LAB.signOut=async()=>{await sb.auth.signOut({scope:'local'});ls.set('name','');location.reload()};
return{db:{doc,collection},user:{me:async()=>prof(id),profiles:async a=>Object.fromEntries(a.map(i=>[i,prof(i)]))},me:prof(id),write:true,room,downloads:{async save({filename,data}){const u=URL.createObjectURL(data instanceof Blob?data:new Blob([data])),a=el('a',{href:u,download:filename});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}}}}};
