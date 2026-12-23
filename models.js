/* 3D shapes: catalogue furniture (parts) and the objects placed from the lab scan (solidParts) */
const T=window.THREE,ROOM0={w:8.17,d:6.54,h:2.62};
const CAT={bench:['Lab bench',180,75,90],island:['Island bench',300,150,90],sink:['Sink bench',120,75,90],desk:['Desk',140,70,74],hood:['Fume hood',150,85,235],bsc:['Biosafety cabinet',130,80,220],fridge:['Fridge',70,75,190],ult:['−80 °C freezer',95,90,198],cabinet:['Storage cabinet',90,45,190],rack:['Open shelving',90,45,190],shelf:['Wall shelf',120,30,35,{y:145}],incubator:['Incubator',65,65,90,{sit:1}],centrifuge:['Centrifuge',55,60,40,{sit:1}],microscope:['Microscope',25,40,45,{sit:1}],cycler:['PCR cycler',25,40,25,{sit:1}],balance:['Balance',22,32,30,{sit:1}],monitor:['Computer',55,22,45,{sit:1}],gas:['Gas cylinder',23,23,150],stool:['Stool',40,40,65],cart:['Cart',80,50,90],bin:['Waste bin',40,40,60],door:['Door',90,8,210],window:['Window',140,6,120,{y:95}],wall:['Wall',200,10,300],box:['Box',50,50,50]};
/* parts: [shape, x, bottom y, z, w, h, d, tone] in metres; tone 0 light 1 mid 2 dark */
function parts(k,w,h,d){const t=Math.min(.04,h*.1),p=[],b=(...a)=>p.push(['b',...a]),c=(...a)=>p.push(['c',...a]);
const legs=(H,s=.05,y=0)=>{for(const x of[-1,1])for(const z of[-1,1])b(x*(w/2-s),y,z*(d/2-s),s,H,s,1)};
const doors=(n,y,H,zz=d/2)=>{for(let i=0;i<n;i++)b(-w/2+w*(i+.5)/n,y,zz,w/n-.02,H,.015,0)};
switch(k){
case'bench':case'island':case'sink':{b(0,.08,0,w-.06,h-t-.08,d-.08,1);const n=Math.max(1,Math.round(w/.6));doors(n,.12,h-t-.16,d/2-.04);if(k=='island')doors(n,.12,h-t-.16,-d/2+.04);b(0,h-t,0,w,t,d,2);
 if(k=='sink'){b(0,h-.005,0,Math.min(.55,w*.5),.012,d*.55,0);c(0,h,-d*.36,.03,.28,.03,0);b(0,h+.26,-d*.22,.03,.03,d*.3,0)}break}
case'desk':legs(h-t);b(0,h-t,0,w,t,d,2);break;
case'hood':case'bsc':{const y=Math.min(.85,h*.38);if(k=='hood'){b(0,0,0,w,y-.04,d-.06,1);doors(2,.06,y-.14,d/2-.03)}else legs(y-.04,.06);b(0,y-.04,0,w,.04,d,2);const H=(h-y)*.68;b(-w/2+.03,y,0,.06,H,d,0);b(w/2-.03,y,0,.06,H,d,0);b(0,y,-d/2+.02,w-.12,H,.04,1);b(0,y+H,0,w,h-y-H,d,0);b(0,y+H*.5,d/2-.03,w-.12,H*.5,.012,1);break}
case'fridge':case'ult':case'incubator':{b(0,0,-.02,w,h,d-.04,0);if(k=='fridge'){b(0,h*.68,d/2-.02,w-.02,h*.31,.035,1);b(0,.04,d/2-.02,w-.02,h*.62,.035,1)}else b(0,h*.05,d/2-.02,w-.03,h*(k=='ult'?.8:.9),.035,1);b(w*.4,h*.45,d/2+.005,.025,h*.2,.03,2);break}
case'cabinet':b(0,0,-.01,w,h,d-.02,1);doors(2,.05,h-.1,d/2-.012);b(-.03,h*.45,d/2,.015,h*.1,.02,2);b(.03,h*.45,d/2,.015,h*.1,.02,2);break;
case'rack':{legs(h,.035);const n=Math.max(2,Math.round(h/.45));for(let i=0;i<n;i++)b(0,.1+(h-.13)*i/(n-1),0,w,.025,d,i==n-1?0:0);break}
case'shelf':b(0,0,0,w,.025,d,0);b(0,h-.025,0,w,.025,d,0);b(-w/2+.012,0,0,.024,h,d,1);b(w/2-.012,0,0,.024,h,d,1);break;
case'centrifuge':b(0,0,0,w,h*.75,d,0);c(0,h*.75,-d*.05,w*.86,h*.25,d*.8,1);b(0,h*.35,d/2,w*.6,h*.25,.01,2);break;
case'microscope':b(0,0,0,w,h*.1,d,2);b(0,h*.1,-d*.35,w*.35,h*.7,d*.18,0);b(0,h*.38,d*.05,w*.8,h*.05,d*.5,2);b(0,h*.7,-d*.05,w*.4,h*.14,d*.65,0);c(0,h*.45,d*.08,w*.22,h*.25,w*.22,1);c(-w*.14,h*.84,d*.22,w*.16,h*.16,w*.16,2);c(w*.14,h*.84,d*.22,w*.16,h*.16,w*.16,2);break;
case'cycler':b(0,0,0,w,h*.7,d,0);b(0,h*.7,-d*.12,w*.85,h*.3,d*.7,1);b(0,h*.7,d*.36,w*.7,h*.04,d*.2,2);break;
case'balance':b(0,0,0,w,h*.22,d,0);c(0,h*.22,-d*.1,w*.5,h*.05,w*.5,2);for(const x of[-1,1])b(x*w*.46,h*.22,-d*.1,.006,h*.72,d*.6,1);b(0,h*.94,-d*.1,w,h*.06,d*.62,1);break;
case'monitor':b(0,0,0,w*.4,.015,d,1);b(0,0,-d*.1,w*.08,h*.4,.03,1);b(0,h*.25,0,w,h*.75,.035,2);break;
case'gas':c(0,0,0,w,h*.86,d,1);c(0,h*.86,0,w*.55,h*.05,d*.55,1);c(0,h*.91,0,w*.3,h*.09,d*.3,2);break;
case'stool':c(0,0,0,w,.03,d,1);c(0,.03,0,.05,h-.09,.05,1);c(0,h-.06,0,w*.9,.06,d*.9,2);break;
case'cart':legs(h,.03);for(const y of[.12,.5,.92])b(0,h*y,0,w,.03,d,0);break;
case'bin':c(0,0,0,w*.92,h*.9,d*.92,1);c(0,h*.9,0,w,h*.1,d,2);break;
case'door':b(0,0,0,w,h,d*.6,1);b(-w/2+.02,0,0,.04,h,d,0);b(w/2-.02,0,0,.04,h,d,0);b(0,h-.04,0,w,.04,d,0);b(w*.36,h*.47,0,.1,.025,d*1.5,2);break;
case'window':b(0,0,0,w,.05,d,0);b(0,h-.05,0,w,.05,d,0);for(const x of[-1,0,1])b(x*(w/2-.025),0,0,.05,h,d,0);b(0,.05,0,w-.08,h-.1,d*.2,2);break;
default:b(0,0,0,w,h,d,0)}return p}
/* ---------- clean solid models, one drawing per scanned object ---------- */
const HX={cab:0x93adb2,top:0xeadfc6,edge:0x2b2f38,blue:0x3f6293,navy:0x27408f,yel:0xf2bd1d,box:0xbf9566,blk:0x33363d,wht:0xf3f4f6,stl:0xaab2bd,crm:0xe3dccb,red:0xc33a35,grn:0x1f9a63,wood:0xc9965a,amb:0x7a4320,teal:0x4f7f86,ink:0x4a5377};
const hexM=new Map(),glassM=new T.MeshLambertMaterial({color:0xbfe0ea,transparent:true,opacity:.32,depthWrite:false});
function matOf(t,on){if(t==='glass')return glassM;const h=HX[t],grey=false,k=t+on;let m=hexM.get(k);if(!m){const c=new T.Color(h);if(grey){const l=c.r*.3+c.g*.59+c.b*.11;c.setRGB(l,l,l)}if(on)c.lerp(new T.Color(0xffd23f),.5);m=new T.MeshLambertMaterial({color:c});hexM.set(k,m)}return m}
/* every part: [shape, x, bottom y, z, w, h, d, colour, tilt about z, tilt about x]; the front faces +z */
function solidParts(kind,w,h,d){const P=[],b=(x,y,z,W,H,D,c,rz,rx)=>P.push(['b',x,y,z,W,H,D,c,rz,rx]),c=(x,y,z,W,H,D,t,rz,rx)=>P.push(['c',x,y,z,W,H,D,t,rz,rx]);
let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,one=a=>a[Math.floor(rnd()*a.length)];
const legs=(W,D,H,t,s=.04,x=0,y=0)=>{for(const i of[-1,1])for(const j of[-1,1])b(x+i*(W/2-s/2),y,j*(D/2-s/2),s,H,s,t)};
/* a run of base cupboards from x0 to x1; n fronts, 'd' door or 'r' drawers; s=+1 front, -1 back */
const run=(x0,x1,z0,z1,H,f,s=1)=>{const W=x1-x0,n=f.length,D=z1-z0;b((x0+x1)/2,.07,(z0+z1)/2,W,H-.07,D,'crm');b((x0+x1)/2,0,(z0+z1)/2,W-.04,.07,D-.08,'edge');[...f].forEach((k,i)=>{const x=x0+W*(i+.5)/n,q=W/n-.025,z=s>0?z1+.008:z0-.008,hz=z+s*.018;if(k==='d'){b(x,.1,z,q,(H-.13)*.76,.016,'cab');b(x,.1+(H-.13)*.78,z,q,(H-.13)*.22,.016,'cab');b(x-q*.38,.45,hz,.014,.1,.02,'navy');b(x,.1+(H-.13)*.88,hz,.1,.014,.02,'navy')}else for(let j=0;j<4;j++){const e=(H-.13)/4;b(x,.1+j*e,z,q,e-.015,.016,'cab');b(x,.1+j*e+e*.5,hz,.1,.014,.02,'navy')}})};
const slab=(x,W,H,z=0,D=d)=>{b(x,H-.045,z,W,.03,D,'edge');b(x,H-.015,z,W-.03,.015,D-.03,'top')};
const jar=(x,y,z,s,H)=>{c(x,y,z,s,H*.8,s,one(['wht','wht','amb','crm','glass','wht','amb']));c(x,y+H*.8,z,s*.8,H*.2,s*.8,one(['red','red','edge','navy','grn','wht']))};
const jars=(y,z,W,H,D)=>{for(let x=-W/2+.05;x<W/2-.04;){const s=.055+rnd()*.05;for(let q=-D/2+s/2+.01;q<D/2-s/2;q+=s+.05+rnd()*.05)jar(x,y,q+z,s,H*(.6+rnd()*.4));x+=s+.02+rnd()*.03}};
const packs=(y,z,W,H,D,x0=0)=>{for(let x=-W/2+.03;x<W/2-.12;){const s=Math.min(.12+rnd()*.24,W/2-x-.02);if(rnd()<.85)b(x0+x+s/2,y,z,s,H*(.4+rnd()*.6),D*(.6+rnd()*.3),one(['box','wht','wht','navy','stl','crm']));x+=s+.03}};
const carton=(W,H,D,open)=>{if(!open){b(0,0,0,W,H,D,'box');b(0,H-.002,0,W*.98,.006,.05,'crm');return}const t=.012;b(0,0,0,W,t,D,'box');b(0,0,D/2-t/2,W,H,t,'box');b(0,0,-D/2+t/2,W,H,t,'box');b(W/2-t/2,0,0,t,H,D,'box');b(-W/2+t/2,0,0,t,H,D,'box')};
switch(kind){
case'island':{const e=w*.177,x1=w/2-e;/* sink block at the right-hand end */run(-w/2+.62,x1,-d/2+.05,-.02,h-.045,'rdrrd',-1);run(-w/2+.62,x1,.02,d/2-.05,h-.045,'rdrrrr'.slice(0,5),1);b(x1+e/2-.02,0,0,e-.05,h-.045,d-.1,'crm');for(const z of[-d/2+.08,d/2-.08])b(-w/2+.05,0,z,.05,h-.045,.05,'blue');slab(0,w,h);
 b(x1+e*.48,h-.002,-.1,.32,.008,.55,'stl');b(x1+e*.48,h+.004,-.1,.27,.004,.5,'ink');c(x1+e*.48,h,.34,.24,.13,.24,'blk');for(const[x,z,t]of[[.2,-.55,'red'],[.34,-.58,'grn'],[.6,-.42,'red'],[.62,.5,'wht'],[.5,.57,'wht'],[.36,.58,'wht'],[.22,.58,'wht']]){c(x1+e*x,h,z,.075,.16,.075,'wht');c(x1+e*x,h+.16,z,.035,.05,.035,t)}b(x1+.015,h,0,.012,.42,d*.93,'glass');break}
case'bench-n':{run(-w*.105,w/2-.42*0-.3,-d/2+.1,d/2-.06,h-.045,'drr');slab(0,w,h);for(const x of[-w/2+.05,-w*.3])b(x,0,d/2-.08,.05,h-.045,.05,'blue');for(const x of[-w*.36,-w*.33,-w*.24])c(x,h,-.12,.1,.24,.1,'amb');b(w*.33,h,-.2,.3,.16,.2,'stl');break}
case'bench-s':{/* local x runs right to left in the room */run(-w/2+.06,w*.165,-d/2+.1,d/2-.06,h-.045,'drdrdr'.slice(0,6));run(w*.37,w*.48,-d/2+.1,d/2-.06,h-.045,'r');slab(0,w,h);c(w*.1,h,.05,.26,.16,.26,'glass');for(const[x,t]of[[-.44,'wht'],[-.4,'navy'],[-.2,'glass'],[-.16,'wht'],[.22,'crm']])b(w*x,h,.05,.15,.12,.18,t);break}
case'desk':run(-w/2+.05,-w*.05,-d/2+.06,d/2-.05,h-.045,'r');slab(0,w,h);for(const z of[-1,1])b(w/2-.04,0,z*(d/2-.05),.045,h-.045,.045,'navy');b(w*.2,h,.05,.22,.02,.16,'navy');c(-w*.02,h,0,.09,.2,.09,'amb');b(w*.33,h,-.1,.16,.09,.2,'wht');break;
case'shelfrack':{const s=[h*.335,h*.665];for(const y of s){b(0,y-.03,0,w,.03,d,'top');jars(y,0,w,.24,d*.95)}b(0,s[0]-.19,0,w,.14,d*.72,'blue');for(let i=0;i<9;i++)for(const z of[-1,1])b(-w/2+w*(i+.5)/9,s[0]-.15,z*d*.365,.09,.06,.01,'crm');for(const x of[-.49,-.17,.16,.49]){b(w*x,0,0,.05,s[1],.05,'blue');b(w*x,s[1]-.1,0,.04,.07,d*.8,'blue')}break}
case'wallshelf':{const lv=[0,h*.47,h*.9].slice(0,h>.88?3:2);lv.forEach((y,i)=>{b(0,y,0,w,.028,d,'top');if(i===0)jars(y+.028,.02,w,.2,d*.55);else packs(y+.028,0,w,Math.min(.3,i===1?h*.38:h*.2),d*.8)});for(let i=0;i<4;i++)b(-w/2+w*(i+.5)/4,0,-d/2+.01,.03,h,.012,'stl');break}
case'clockshelf':b(0,0,0,w,.028,d,'top');b(0,h*.52,0,w,.028,d,'top');b(-w*.02,.028,.04,w*.42,.17,.08,'blk');b(-w*.02,.075,.083,w*.3,.07,.006,'red');b(-w*.4,.028,0,w*.14,.2,.2,'box');b(-w*.24,.028,0,w*.1,.12,.18,'wht');b(w*.4,.028,0,w*.18,.16,.25,'blk');b(0,h*.52+.028,0,.24,.24,.24,'box');b(w*.3,h*.52+.028,0,.26,.1,.2,'navy');break;
case'hood':case'hoodb':{const y=.9,s=y+h*.36,B=kind==='hoodb'?'navy':'cab',F=kind==='hoodb'?'crm':'cab';b(0,0,-.02,w-.1,y-.2,d-.08,F);for(const x of[-1,1]){b(x*(w-.1)/4,.06,d/2-.055,(w-.14)/2,y-.3,.02,F);b(x*.04,y*.5,d/2-.04,.015,.1,.02,'navy')}b(0,y-.2,-.01,w-.1,.17,d-.04,B);for(let i=0;i<7;i++)i%3?b(-w*.36+w*.12*i,y-.16,d/2-.02,.08,.08,.015,'wht'):c(-w*.36+w*.12*i,y-.16,d/2-.03,.06,.07,.03,'wht');b(0,y-.03,0,w-.1,.03,d-.02,'top');
 for(const x of[-1,1]){b(x*(w/2-.03),0,0,.06,h,d,kind==='hoodb'?'navy':'teal')}b(0,y,-d/2+.02,w-.12,s-y+.2,.03,kind==='hoodb'?'wht':'crm');b(0,s+.12,0,w-.12,h-s-.12,d-.02,'crm');b(0,s-.12,d/2-.05,w-.12,.24,.012,'glass');b(0,s-.14,d/2-.045,w-.12,.025,.03,'stl');for(const x of[-.28,.05,.3])b(w*x,y,-.12,.014,s-y,.014,'stl');b(0,y+.32,-.12,w*.75,.012,.012,'stl');b(-w*.22,y,.08,.18,.08,.2,'wht');c(-w*.22,y+.08,.08,.13,.02,.13,'stl');c(w*.05,y,.02,.09,.18,.09,'amb');c(w*.16,y,.05,.08,.14,.08,'glass');c(w*.3,y,.0,.1,.14,.1,'yel');break}
case'flam':b(0,.05,0,w,h-.05,d-.02,'yel');b(0,0,0,w-.06,.05,d-.08,'edge');b(0,.12,d/2-.005,w-.06,h-.2,.012,'yel');b(-w*.28,h*.55,d/2+.004,.1,.07,.02,'blk');b(.02,h*.83,d/2+.004,w*.5,.16,.008,'wht');b(.04,h*.62,d/2+.004,w*.4,.12,.008,'wht');b(0,h*.08,d/2+.004,w*.7,.1,.008,'blk');break;
case'tub':b(0,0,0,w,h*.5,d*.8,'grn');b(0,h*.46,0,w+.03,.03,d*.84,'grn');b(0,h*.5,0,w*.7,h*.28,d*.5,'navy');b(.04,h*.7,0,w*.5,h*.2,d*.4,'wht');break;
case'fridge1':b(0,.03,-.015,w,h-.03,d-.03,'wht');b(0,.06,d/2-.015,w-.01,h-.1,.035,'wht');b(w*.4,h*.6,d/2+.01,.02,.18,.025,'stl');b(0,h,-.02,w*.9,.01,d*.9,'stl');break;
case'fridge2':b(0,.03,-.02,w,h-.03,d-.04,'stl');b(0,.05,d/2-.02,w-.01,h*.66,.04,'stl');b(0,h*.7,d/2-.02,w-.01,h*.29,.04,'stl');b(-w*.42,h*.45,d/2+.01,.02,.3,.025,'ink');b(-w*.42,h*.74,d/2+.01,.02,.2,.025,'ink');for(let i=0;i<22;i++)b((rnd()-.5)*w*.75,h*(.73+rnd()*.23),d/2+.004,.05+rnd()*.05,.04+rnd()*.04,.006,one(['wht','red','navy','yel','grn','box']));b(0,h*.58,d/2+.004,.16,.12,.006,'wht');break;
case'cartrack':legs(w*.5,d*.8,h*.52,'wht',.035,-w*.22);for(const y of[.2,.52])b(-w*.22,h*y,0,w*.5,.02,d*.8,'wht');for(const z of[-.12,.02,.14]){c(-w*.3,h*.54,z,.1,.2,.1,'blk');c(-w*.3,h*.58,z,.104,.09,.104,'yel')}b(w*.15,h*.54,0,w*.45,h*.22,d*.8,'box');b(w*.13,h*.77,0,w*.4,h*.18,d*.7,'box',.12);break;
case'binbroom':c(w*.08,0,-.02,.4,.5,.4,'blk');c(w*.08,.42,-.02,.44,.1,.44,'red');c(w*.08,.52,-.02,.42,.04,.42,'blk');c(-w*.36,.05,.18,.025,h-.1,.025,'wood',-.12,-.1);b(-w*.4,0,.24,.1,.08,.24,'red');c(-w*.2,0,.2,.02,h*.9,.02,'wht',-.08,-.08);break;
case'cup3':b(0,.06,-.01,w,h-.09,d-.02,'crm');b(0,0,0,w-.04,.06,d-.06,'edge');b(0,h-.03,0,w+.02,.03,d+.02,'top');for(let i=0;i<3;i++){const x=-w/2+w*(i+.5)/3;b(x,.08,d/2-.008,w/3-.012,h-.13,.02,'cab');b(x+(i===0?1:i===1?-1:1)*w*.13,h*.82,d/2+.012,.014,.12,.02,'navy')}packs(h,0,w*.9,.14,d*.6);break;
case'cupb':{const n=Math.max(2,Math.round(w/.42));b(0,0,-.01,w,h,d-.02,'crm');for(let i=0;i<n;i++){b(-w/2+w*(i+.5)/n,.01,d/2-.01,w/n-.012,h-.02,.02,'cab');b(-w/2+w*(i+(i%2?.15:.85))/n,.08,d/2+.008,.014,.12,.018,'navy')}break}
case'coats':b(0,h-.05,-d/2+.015,w*.95,.06,.02,'wood');for(let i=0;i<4;i++){const x=-w*.42+i*.15;b(x,.1+i%2*.05,-d*.15,.14,h-.32,.12+i%2*.04,'wht',(i-1.5)*.03);b(x,h-.25,-d*.2,.09,.17,.08,'wht');c(x,h-.09,-d*.3,.02,.05,.06,'stl')}break;
case'carton':carton(w,h,d,false);break;case'cartono':carton(w,h,d,true);b(0,h*.6,0,w*.8,.04,d*.8,one(['wht','crm']));break;
case'labstool':for(let i=0;i<5;i++){const a=i*Math.PI*.4;b(Math.sin(a)*.12,.05,Math.cos(a)*.12,.045+Math.abs(Math.sin(a))*.2,.03,.045+Math.abs(Math.cos(a))*.2,'blk');c(Math.sin(a)*.24,0,Math.cos(a)*.24,.05,.05,.05,'blk')}c(0,.05,0,.05,h*.5,.05,'blk');c(0,.2,0,.4,.02,.4,'stl');c(0,.202,0,.35,.022,.35,'blk');c(0,h*.58,0,.42,.06,.42,'blk');b(0,h*.6,-.2,.04,h*.25,.03,'blk');b(0,h*.76,-.19,.36,h*.24,.05,'blk');break;
case'stepstool':c(0,0,0,w,h*.32,d,'blk');c(0,h*.32,0,w*.8,h*.6,d*.8,'blk');c(0,h*.9,0,w*.84,h*.1,d*.84,'ink');c(0,h*.3,0,w*1.01,.012,d*1.01,'stl');break;
case'roll':for(const x of[-1,1]){b(x*w*.44,0,d*.12,.025,h,.025,'ink',0,-.13);b(x*w*.44,0,-d*.2,.025,h*.65,.025,'ink',0,.25)}b(0,h*.96,-.0,w*.9,.025,.025,'ink');P.push(['h',0,h*.52,0,w*.78,d*.75,d*.75,'wht']);P.push(['h',0,h*.52,0,w,.03,.03,'ink']);break;
case'chair':for(const x of[-1,1]){b(x*w*.4,0,.02,.025,h*.98,.025,'stl',0,-.22);b(x*w*.36,0,0,.025,h*.52,.025,'stl',0,.6)}b(0,h*.47,.03,w*.78,.025,d*.75,'wood');b(0,h*.78,-d*.24,w*.78,h*.2,.02,'wood',0,-.15);break;
case'bucket':c(0,0,0,w*.88,h*.9,d*1.15,'wht');c(0,h*.88,0,w,h*.12,d*1.3,'wht');break;
case'jerry':b(0,0,0,w,h*.88,d,'wht');c(-w*.2,h*.86,0,.08,h*.12,.08,'blk');b(w*.12,h*.88,0,w*.35,.03,.04,'wht');break;
case'toolbox':b(0,0,0,w,h*.3,d,'blk');b(0,h*.32,0,w,h*.32,d,'crm');b(0,h*.68,0,w,h*.27,d,'blk');b(0,h*.86,d/2,w*.4,h*.08,.01,'yel');b(0,h*.95,0,w*.4,h*.05,.04,'yel');break;
case'drum':for(const[x,z]of[[.3,.3],[-.3,.3],[.3,-.3],[-.3,-.3]])c(w*x,0,d*z,.06,.07,.06,'blk');c(0,.07,0,w*.85,h*.62,d*.95,'stl');c(0,h*.76,0,w*.6,h*.12,d*.7,'stl');c(0,h*.88,0,w*.4,h*.12,d*.45,'red');break;
case'foil':b(0,0,0,w*.5,h,d,'stl',.08);b(w*.3,0,0,w*.35,h*.7,d,'red',.1);break;
case'pumph':b(-w*.15,0,0,w*.7,h*.52,d*.6,'stl');b(-w*.15,h*.4,d*.302,w*.5,.12,.01,'blk');b(-w*.15,h*.66,0,w*.6,h*.34,d*.55,'blue');b(-w*.15,h*.72,d*.28,w*.4,h*.16,.01,'wht');P.push(['t',w*.2,h*.58,d*.32,.42,.42,.42,'blk']);break;
case'vials':{for(const x of[-1,1])for(const z of[-1,1])b(x*(w/2-.012),0,z*(d/2-.012),.024,h,.024,'blk');for(const y of[0,h*.48,h-.024])b(0,y,0,w,.024,d,y===h*.48?'glass':'blk');for(const y of[.024,h*.48+.024])for(let i=0;i<4;i++)for(let j=0;j<3;j++)jar(-w*.33+i*w*.22,y,-d*.28+j*d*.28,.05,.13);b(0,0,d/2,w,h,.006,'glass');break}
case'desic':c(0,0,0,.24,h*.5,.24,'glass');c(0,h*.5,0,.26,.015,.26,'stl');c(0,h*.5+.015,0,.2,h*.3,.2,'glass');c(0,h*.85,0,.05,h*.15,.05,'yel');break;
case'blkbox':b(0,0,0,w,h*.6,d,'blk');b(0,h*.6,-d*.1,w*.7,h*.15,d*.6,'ink');for(const x of[-1,1])b(x*w*.22,h*.7,-d*.1,w*.16,h*.3,d*.35,'blk');break;
case'wrap':b(0,0,0,w*.8,h*.7,d*.7,'wht',.05);b(.02,h*.4,0,w*.6,h*.5,d*.55,'glass',-.12);break;
case'micro':b(0,0,0,w,h*.8,d,'crm');b(-w*.1,h*.08,d/2,w*.68,h*.62,.012,'blk');for(let i=0;i<4;i++)c(w*.37,h*(.12+i*.15),d/2-.006,.035,.03,.02,'stl');b(-.02,h*.8,0,w*.6,h*.12,d*.6,'glass');break;
case'pc':b(0,0,-.02,.2,.015,.16,'blk');b(0,.01,-.04,.04,h*.4,.03,'blk');b(0,h*.22,-.02,w*.9,h*.78,.03,'blk');b(0,h*.25,-.002,w*.86,h*.72,.006,'ink');b(-.05,0,d*.45,w*.75,.02,.14,'blk');b(w*.42,0,d*.45,.06,.03,.1,'blk');break;
case'centri':b(0,0,0,w*.86,h*.72,d*.95,'wht');b(0,h*.72,-d*.05,w*.78,h*.24,d*.75,'crm');b(-.02,h*.2,d*.48,w*.6,h*.36,.01,'cab');for(const x of[-.12,.02,.12])c(x,h*.3,d*.48,.035,.03,.02,'ink');break;
case'heater':b(0,0,-.04,w*.75,h*.9,d*.6,'yel');b(0,h*.9,-.04,w*.78,h*.1,d*.62,'wht');b(0,0,d*.32,w*.85,h*.28,d*.3,'yel');for(const x of[-.05,.05])c(x,h*.28,d*.32,.03,.02,.03,'blk');break;
case'spump':b(0,0,0,w,h*.75,d*.75,'blue');b(0,h*.1,d*.376,w*.7,h*.5,.008,'wht');b(0,h*.9,0,w*.5,.02,.03,'blk');for(const x of[-1,1])b(x*w*.25,h*.7,0,.02,h*.22,.03,'blk');break;
case'tips':for(const[x,y,z]of[[-.09,0,.1],[.08,0,.06],[.08,.1,.05],[-.08,0,-.1]]){b(x,y,z,.13,.06,.1,'navy');b(x,y+.06,z,.13,.035,.1,'glass')}break;
case'dry':for(const x of[-1,1]){b(x*w*.46,0,0,.045,h,.045,'blk')}for(const y of[.28,.52,.76,.97]){b(0,h*y-.05,0,w,.045,.045,'blk');for(let i=0;i<9;i++)c(-w*.42+w*.84*i/8,h*y-.035,.05,.014,.13,.014,'blk',0,.6)}c(-w*.4,h*.95,.12,.12,.16,.12,'glass');break;
case'rotavap':b(-.02,0,0,w*.75,.09,d*.7,'blk');c(w*.12,.09,.05,.27,.14,.27,'stl');c(w*.12,.2,.05,.24,.02,.24,'ink');b(-w*.25,.09,-.08,.11,h*.52,.1,'wht');b(-w*.12,h*.52,-.04,.24,.1,.12,'wht',.25);c(w*.12,.2,.05,.13,.16,.13,'glass',.5);c(-w*.02,h*.56,0,.09,h*.42,.09,'glass',-.35);c(-w*.36,.12,.1,.12,.14,.12,'glass');b(-w*.05,.03,d*.352,.2,.05,.01,'ink');break;
case'inst':b(0,0,0,w*.9,h*.35,d*.7,'stl');b(0,h*.35,-.02,w*.8,h*.35,d*.5,'blue');b(0,h*.68,.02,w*.75,h*.3,d*.3,'blue',0,-.25);b(0,h*.74,d*.16,w*.5,h*.17,.01,'glass',0,-.25);break;
case'panel':b(0,.05,-.06,w,h*.86,.03,'blk');b(0,.075,-.042,w*.94,h*.76,.006,'navy');b(-.02,0,.02,w*.8,.03,.14,'blk');b(-w*.12,0,.18,.26,.06,.1,'yel');break;
case'hplc':b(0,0,0,w,h*.5,d*.8,'wht');b(0,h*.51,0,w,h*.47,d*.8,'crm');b(w*.1,h*.7,d*.402,w*.4,h*.12,.008,'cab');b(0,h*.3,d*.402,w*.6,.02,.008,'ink');break;
case'blueinst':b(0,0,0,w*.8,h*.62,d*.8,'navy');b(-w*.1,h*.12,d*.402,w*.35,h*.35,.01,'ink');b(0,h*.62,.04,w*.72,h*.38,.03,'blk',0,-.12);b(0,h*.65,.062,w*.64,h*.3,.006,'cab',0,-.12);for(const x of[-.1,.0,.1])c(x,h*.62,-.12,.05,.12,.05,'yel');break;
case'oven':b(0,.02,0,w,h-.02,d,'wht');b(0,h*.74,d/2,w,h*.24,.012,'red');b(0,h*.08,d/2,w*.92,h*.62,.014,'stl');b(-w*.36,h*.42,d/2+.02,.12,.025,.03,'blk');for(const x of[.2,.32])c(w*x,h*.8,d/2,.035,.035,.03,'blk');break;
case'hotp':b(0,0,0,w*.6,h*.3,d*.8,'red');b(0,h*.3,0,w*.56,h*.1,d*.75,'stl');for(const x of[-.06,.06])c(x,h*.08,d*.4,.03,.035,.02,'wht');b(-w*.36,0,-.05,.18,h*.6,.2,'box');break;
case'bottles':for(const[x,z,s]of[[-.04,.1,.075],[.04,.02,.085],[-.05,-.04,.07],[.05,-.12,.075],[-.03,-.14,.06]]){c(x,0,z,s,h*.72,s,'amb');c(x,h*.72,z,s*.6,h*.2,s*.6,'red')}break;
case'cartws':{const t=.73;legs(w,d*.86,t,'navy',.045,0,.09);for(const y of[.22,t+.06])b(0,y,0,w,.04,d*.86,'navy');for(const x of[-1,1])for(const z of[-1,1])c(x*(w/2-.04),0,z*(d*.43-.04),.08,.09,.08,'blk');c(-w*.2,.26,.12,.26,.32,.26,'wht');c(w*.12,.26,.14,.15,.3,.15,'amb');const y=t+.1,H=h-y;b(0,y,-.04,w,H*.95,d*.8,'stl');b(0,y+H*.02,d*.37,w*.82,H*.42,.03,'teal');b(0,y+H*.46,d*.33,w*.82,H*.45,.03,'teal',0,-.18);for(const x of[-.2,.2])b(w*x,y+H*.1,d*.39,.16,.02,.03,'blk');b(0,y+H*.44,d*.385,w*.84,.02,.03,'edge');c(w*.05,h-.02,-.1,.1,.08,.1,'wht');break}
case'ice':legs(w*.7,d*.8,h*.5,'yel',.045);for(const y of[.12,.46])b(0,h*y,0,w*.7,.03,d*.8,'crm');b(-.02,h*.15,.05,.24,.3,.22,'navy');b(0,h*.5,0,w*.62,h*.3,d*.75,'stl');b(0,h*.55,d*.376,w*.3,h*.16,.008,'wht');b(0,h*.8,0,w*.6,h*.2,d*.72,'blk');break;
default:b(0,0,0,w,h,d,'stl')}return P}
const HOR=new T.CylinderGeometry(.5,.5,1,28).rotateZ(Math.PI/2),TOR=new T.TorusGeometry(.42,.07,10,30);
const boxG=new T.BoxGeometry(1,1,1).translate(0,.5,0),cylG=new T.CylinderGeometry(.5,.5,1,24).translate(0,.5,0);
function solidGroup(kind,f,w,h,d,on){const g=new T.Group(),odd=Math.abs(f)===90;for(const[s,x,y,z,W,H,D,c,rz,rx]of solidParts(kind,odd?d:w,h,odd?w:d)){const m=new T.Mesh(s==='b'?boxG:s==='c'?cylG:s==='h'?HOR:TOR,matOf(c,on));m.position.set(x,y,z);m.scale.set(Math.max(W,.003),Math.max(H,.003),Math.max(D,.003));if(rz)m.rotation.z=rz;if(rx)m.rotation.x=rx;m.castShadow=m.receiveShadow=c!=='glass';g.add(m)}g.rotation.y=f*Math.PI/180;return g}
/* the building itself: window wall, door, notice board, the closed shaft and the two wall units */
let archW=null;
function arch(k){const g=new T.Group(),W=ROOM0.w/2,D=ROOM0.d/2,H=ROOM0.h,add=(p,x,y,z,w,h,d,c)=>{const m=new T.Mesh(boxG,matOf(c,false));m.position.set(x,y,z);m.scale.set(w,h,d);m.receiveShadow=true;m.castShadow=c!=='glass';p.add(m)},raw=(z)=>(z+.06)*.86;archW=new T.Group();
 add(archW,-W+.235,0,0,.47,1.36,D*2,'wht');for(const[a,b]of[[3.2,2.25],[1.65,.3],[-.3,-1.65],[-2.2,-3.1]]){const z=raw((a+b)/2),w=(a-b)*.86;add(archW,-W+.05,1.38,z,.03,1.06,w,'glass');for(const q of[-1,1])add(archW,-W+.06,1.38,z+q*w/2,.06,1.06,.05,'stl');for(const y of[1.38,2.02,2.4])add(archW,-W+.06,y,z,.06,.05,w,'stl')}for(const[z,w]of[[raw(1.95),.42],[raw(0),.42],[raw(-1.92),.36]])add(archW,-W+.2,1.36,z,.4,H-1.36,w,'wht');g.add(archW);
 add(g,2.56+(W-2.56)/2,0,raw(-.64),W-2.56,H,1.13,'wht');
 const E=new T.Group();add(E,W-.02,0,raw(2.35),.05,2.06,.8,'cab');for(const q of[-1,1])add(E,W-.03,0,raw(2.35)+q*.43,.08,2.1,.06,'stl');add(E,W-.03,2.06,raw(2.35),.08,.06,.92,'stl');add(E,W-.06,1,raw(2.35)-.32,.05,.03,.1,'edge');add(E,W-.03,2.2,raw(2.55),.03,.16,.4,'grn');add(E,W-.02,1.5,raw(1.17),.025,.55,.78,'wood');for(let i=0;i<6;i++)add(E,W-.036,1.56+(i%2)*.24,raw(.85+Math.floor(i/2)*.3),.006,.2,.15,'wht');g.add(E);E.name='e';
 const N=new T.Group();add(N,-2.2,2.12,-D+.1,1.1,.32,.18,'crm');add(N,-2.2,2.15,-D+.195,.95,.07,.01,'ink');g.add(N);N.name='n';archW.name='w';const Q=new T.Group();for(const x of[-2.05,.85]){add(Q,x,2.12,D-.1,.85,.32,.18,'crm');add(Q,x,2.15,D-.195,.75,.07,.01,'ink')}g.add(Q);Q.name='s';g.scale.setScalar(k);return g}
/* ---------- furniture that opens: a hollow body with shelves, and doors on hinges ---------- */
const opens=it=>['flam','fridge1','fridge2','cup3','cupb','hood','hoodb'].includes(it.p)?it.p:!it.p&&['fridge','ult','incubator','cabinet','hood'].includes(it.k)?'c-'+it.k:null;
/* size in the object's own facing, front towards +z */
const facing=it=>{const f=it.p?it.f||0:0,odd=Math.abs(f)===90;return{f,w:odd?it.d:it.w,d:odd?it.w:it.d,h:it.h}};
function openParts(kind,w,h,d){let look=null;const body=[],doors=[],shelves=[],T0=.045,F=d/2-T0,b=(x,y,z,W,H,D,c)=>body.push(['b',x,y,z,W,H,D,c]);
/* a box open at the front between x0..x1 and y0..y1, with n shelves */
const shell=(x0,x1,y0,y1,out,inn,n,t=.03)=>{const W=x1-x0,H=y1-y0,x=(x0+x1)/2,D=F+d/2,z=(F-d/2)/2,q=.006;b(x,y0,-d/2+t/2,W,H,t,out);b(x0+t/2,y0,z,t,H,D,out);b(x1-t/2,y0,z,t,H,D,out);b(x,y0,z,W,t,D,out);b(x,y1-t,z,W,t,D,out);
 b(x,y0+t,-d/2+t,W-2*t,H-2*t,q,inn);b(x0+t,y0+t,z,q,H-2*t,D-t,inn);b(x1-t,y0+t,z,q,H-2*t,D-t,inn);b(x,y0+t,z,W-2*t,q,D-t,inn);
 for(let i=0;i<=n;i++){const y=y0+t+(H-2*t)*i/(n+1);if(i)b(x,y,z+t/2,W-2*t,.014,D-t-.05,'stl');shelves.push({x0:x0+t+.03,x1:x1-t-.03,y:y+(i?.014:q),z0:-d/2+t+.04,z1:F-.05,h:(H-2*t)/(n+1)-.03})}};
/* side 1: hinge on the left; -1: hinge on the right. Door parts are measured from the hinge, x going away from it */
const door=(x0,x1,y0,y1,side,c,extra)=>{const W=x1-x0-.008,H=y1-y0-.008,P=[['b',side*W/2,0,T0/2,W,H,T0,c]];extra?.((x,y,W2,H2,D2,c2,z=T0)=>P.push(['b',side*x,y,z+D2/2,W2,H2,D2,c2]),W,H);doors.push({x:side>0?x0+.004:x1-.004,y:y0+.004,z:F,side,parts:P})};
const grip=(b2,W,y,H,c)=>b2(W-.055,y,.022,H,.03,c);
switch(kind){
/* fume hood: everything as drawn, except the base cabinet (its first five parts), which is hollow with two doors */
case'hood':case'hoodb':case'c-hood':{const k=kind==='hoodb'?'hoodb':'hood',c=k==='hoodb'?'crm':'cab',W=w-.12;body.push(...solidParts(k,w,h,d).slice(5));b(0,0,-.03,W-.02,.05,d-.12,'edge');shell(-W/2,W/2,.05,.7,c,'wht',1);for(const s of[1,-1])door(s>0?-W/2:0,s>0?0:W/2,.06,.69,s,c,(q,w2,H)=>grip(q,w2,H*.66,.12,'navy'));shelves.push({x0:-w/2+.12,x1:w/2-.12,y:.9,z0:-d/2+.1,z1:d/2-.14,h:.4,open:true});look=[0,.8];break}
case'flam':shell(-w/2,w/2,.05,h,'yel','yel',3);b(0,0,0,w-.06,.05,d-.08,'edge');door(-w/2,w/2,.06,h,-1,'yel',(q,W,H)=>{q(W-.11,H*.53,.1,.07,.02,'blk');q(W*.5,H*.83,W*.5,.16,.006,'wht');q(W*.47,H*.62,W*.4,.12,.006,'wht');q(W*.5,H*.05,W*.7,.1,.006,'blk')});break;
case'fridge1':shell(-w/2,w/2,.03,h,'wht','wht',3);door(-w/2,w/2,.05,h,1,'wht',(q,W,H)=>grip(q,W,H*.55,.2,'stl'));break;
case'fridge2':{const m=h*.7;shell(-w/2,w/2,.03,m,'stl','wht',3);shell(-w/2,w/2,m,h,'stl','wht',1);
 door(-w/2,w/2,.05,m-.005,-1,'stl',(q,W,H)=>{grip(q,W,H*.6,.3,'ink');q(W*.5,H*.8,.16,.12,.005,'wht')});
 door(-w/2,w/2,m+.005,h,-1,'stl',(q,W,H)=>{grip(q,W,H*.12,.2,'ink');let s=7;const r=()=>(s=s*16807%2147483647)/2147483647,C=['wht','red','navy','yel','grn','box'];for(let i=0;i<20;i++)q(W*(.12+r()*.68),H*(.1+r()*.72),.05+r()*.05,.04+r()*.04,.004+i*.0002,C[Math.floor(r()*6)])});break}
case'cup3':{b(0,0,0,w-.04,.06,d-.06,'edge');b(0,h-.03,0,w+.02,.03,d+.02,'top');for(let i=0;i<3;i++){const a=-w/2+w*i/3,z=-w/2+w*(i+1)/3;shell(a,z,.06,h-.03,'crm','crm',3,.018);door(a,z,.07,h-.035,i===1?-1:1,'cab',(q,W,H)=>grip(q,W,H*.8,.12,'navy'))}break}
case'cupb':{const n=Math.max(2,Math.round(w/.42));for(let i=0;i<n;i++){const a=-w/2+w*i/n,z=-w/2+w*(i+1)/n;shell(a,z,0,h,'crm','crm',1,.018);door(a,z,.005,h-.005,i%2?-1:1,'cab',(q,W)=>grip(q,W,.07,.12,'navy'))}break}
case'c-cabinet':shell(-w/2,w/2,.04,h,'stl','wht',4);for(const s of[1,-1])door(s>0?-w/2:0,s>0?0:w/2,.05,h-.01,s,'wht',(q,W,H)=>grip(q,W,H*.45,.16,'ink'));break;
case'c-fridge':shell(-w/2,w/2,.03,h*.67,'wht','wht',3);shell(-w/2,w/2,h*.67,h,'wht','wht',1);door(-w/2,w/2,.05,h*.665,1,'stl',(q,W,H)=>grip(q,W,H*.6,.3,'ink'));door(-w/2,w/2,h*.675,h,1,'stl',(q,W,H)=>grip(q,W,H*.12,.2,'ink'));break;
default:shell(-w/2,w/2,.03,h,'wht',kind==='c-ult'?'stl':'wht',kind==='c-ult'?4:2);door(-w/2,w/2,.05,h,1,'stl',(q,W,H)=>{grip(q,W,H*.45,Math.min(.35,H*.3),'ink');if(kind==='c-ult')q(W*.5,H*.86,.2,.08,.008,'blk')})}
return{body,doors,shelves,look}}
function openGroup(it){const{f,w,h,d}=facing(it),o=openParts(opens(it),w,h,d),g=new T.Group(),put=(P,to)=>{for(const[s,x,y,z,W,H,D,c,rz,rx]of P){const m=new T.Mesh(s==='c'?cylG:s==='h'?HOR:s==='t'?TOR:boxG,matOf(c,it.lit));m.position.set(x,y,z);m.scale.set(W,H,D);if(rz)m.rotation.z=rz;if(rx)m.rotation.x=rx;m.castShadow=m.receiveShadow=c!=='glass';to.add(m)}};put(o.body,g);g.userData.doors=o.doors.map(q=>{const p=new T.Group();p.position.set(q.x,q.y,q.z);p.userData.side=q.side;put(q.parts,p);g.add(p);return p});g.userData.shelves=o.shelves;g.rotation.y=f*Math.PI/180;return g}
