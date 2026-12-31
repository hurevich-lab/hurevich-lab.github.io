/* The wall shelves of Room 1, drawn from the scan. x is the position along the wall in room coordinates (metres), y the height above the floor, z the distance from the wall.
   The front wall is the long one, the back wall the short and tall one. */
const WALLPLANS={
front:{w:5.289,h:.843,d:.344,X:x=>-.709-x,Y:1.393,
 boards:[[1.92,.33,1.42],[.3,-1.5,1.42],[-1.52,-3.35,1.42],[1.92,.33,1.81],[.31,-1.5,1.845],[-1.52,-3.35,1.845],[-2.78,-3.35,2.13]],rails:[1.79,1.11,.43,.17,-.6,-1.36,-1.63,-2.35,-3.1],
 bays:[{a:.29,b:-1.49,y:1.42,h:.36,nm:'Lower shelf, left of the oven',is:/\boven\b/i}]},
back:{w:3.354,h:.937,d:.396,X:x=>x+1.806,Y:1.428,
 boards:[[-2.16,-.14,1.44],[-3.48,-.15,1.83],[-3.48,-2.73,2.225],[-1.34,-.13,2.195]],rails:[-3.39,-2.95,-2.39,-1.98,-1.55,-1.12,-.81,-.32],
 bays:[{a:-1.44,b:-.15,y:1.44,h:.34,nm:'Lower shelf',is:/\b(?:lower|bottom)\b/i,pc:'Bottles, lower shelf'},{a:-.94,b:-.16,y:1.83,h:.32,nm:'Middle shelf',is:/\b(?:middle|second)\b/i,pc:'Bottles, middle shelf'},{a:-3.46,b:-2.75,y:2.225,h:.35,nm:'Top shelf',is:/\b(?:top|upper)\b/i}]}};
const wallPlan=(w,d)=>WALLPLANS[w/d>11?'front':'back'];
/* the 1 kg bottles on them, as the scan shows them */
const wallLook=n=>({id:/sodium sulf|(?:sodium|potassium) hydroxide|bicarbonate|calcium chloride/i.test(n)?'sq1':/celite/i.test(n)?'sq4':/sand|alumin/i.test(n)?'sq3':'sq2'});
/* where reagents stand on them */
function wallBays(w,h,d){const S=wallPlan(w,d),kx=w/S.w,ky=h/S.h,kz=d/S.d;return S.bays.map(b=>{const x=[S.X(b.a)*kx,S.X(b.b)*kx].sort((p,q)=>p-q);return{x0:x[0],x1:x[1],y:(b.y-S.Y)*ky,z0:-d/2+.025*kz,z1:d/2-.03*kz,h:b.h*ky,run:'w',nm:b.nm,is:b.is,pc:b.pc}})}
function wallShelves(w,h,d,P,pc){const S=wallPlan(w,d),kx=w/S.w,ky=h/S.h,kz=d/S.d,front=S===WALLPLANS.front,sx=front?-1:1;
 const put=(s,x,y,z,W,H,D,c,rz,rx)=>P.push([s,S.X(x)*kx,(y-S.Y)*ky,(z-S.d/2)*kz,W*kx,H*ky,D*kz,c,rz,rx]);
 /* a box from a to b, its back g from the wall; a cylinder; a carton with a label and a flap line */
 const B=(a,b,y,H,D,c,g=.03)=>put('b',(a+b)/2,y,g+D/2,Math.abs(b-a),H,D,c),C=(x,y,z,W,H,c,rz,rx)=>put('c',x,y,z,W,H,W,c,rz,rx),
 T=(a,b,y,H,D,c,l,g=.03)=>{B(a,b,y,H,D,c,g);const m=(a+b)/2,q=Math.abs(b-a);if(l)put('b',m,y+H*.22,g+D,q*.55,H*.42,.003,l);put('b',m,y+H-.001,g+D/2,q*.96,.002,.03,'crm')},
 /* a blue carton with a white and a yellow label */N=(a,b,y,H,D,g=.03)=>{const m=(a+b)/2,q=Math.abs(b-a)-.006;put('b',m,y,g+D/2,q,H,D,'mpl');put('b',m,y+H*.45,g+D,q*.32,H*.25,.003,'wht');put('b',m,y+H*.06,g+D,q*.32,H*.27,.004,'yel')},
 /* a clear bottle with some liquid; a jar */G=(x,y,z,W,H,cap='navy',f=.4)=>{C(x,y+.003,z,W*.93,H*f,'lcw');C(x,y,z,W,H*.62,'glass');put('d',x,y+H*.62,z,W,H*.16,W,'glass');C(x,y+H*.7,z,W*.5,H*.16,'glass');C(x,y+H*.84,z,W*.6,H*.16,cap)},
 J=(x,y,z,W,H,c,cap,l)=>{C(x,y,z,W,H*.76,c);put('d',x,y+H*.76,z,W,H*.08,W,c);C(x,y+H*.8,z,W*.74,H*.2,cap);if(l)C(x,y+H*.16,z,W*1.02,H*.42,l)},
 /* an open tub with clear walls */U=(a,b,y,H,D,c='glass',g=.04)=>{const m=(a+b)/2,q=Math.abs(b-a);put('b',m,y,g+D/2,q,.006,D,c);for(const s of[-1,1]){put('b',m,y,g+D/2+s*D/2,q,H,.005,c);put('b',m+s*q/2,y,g+D/2,.005,H,D,c)}put('b',m,y+H-.008,g+D+.002,q+.012,.01,.008,'lcw')};
 for(const[a,b,y]of S.boards){put('b',(a+b)/2,y-.028,S.d/2,Math.abs(b-a),.028,S.d,'top');for(const x of S.rails)if(x<Math.max(a,b)-.02&&x>Math.min(a,b)+.02){put('b',x,y-.05,S.d*.42,.014,.022,S.d*.8,'hpl');put('b',x,y-.075,.045,.014,.05,.08,'hpl')}}
 const top=S.Y+S.h;for(const x of S.rails){put('b',x,S.Y,.005,.026,S.h,.008,'hpl');for(let y=S.Y+.03;y<top-.03;y+=.065)put('b',x,y,.0095,.007,.03,.002,'gry')}
 if(front){let y=1.42;
  pc('Small things, lower shelf');T(1.92,1.785,y,.1,.2,'box','edge');J(1.84,y+.1,.14,.06,.07,'dkb','blk');N(1.775,1.62,y,.1,.2);J(1.7,y+.1,.13,.075,.135,'dst','blk');J(1.635,y+.1,.12,.045,.11,'amb','blk','lbl');J(1.62,y,.27,.055,.11,'amb','red','lbl');B(1.572,1.54,y,.15,.16,'och',.1);
  J(1.49,y,.2,.08,.2,'amb','red','lbl');C(1.41,y,.13,.08,.2,'glass');C(1.41,y+.2,.13,.084,.012,'lcw');for(const x of[1.4,1.27]){put('s',x,y+.004,.24,.105,.105,.105,'glass');C(x,y+.095,.24,.03,.03,'lcw');put('b',x,y+.05,.24,.112,.008,.112,'lcw')}
  /* three pipettes hang on the edge */for(const x of[1.5,1.465,1.43]){C(x,y-.09,S.d+.02,.022,.15,x===1.465?'lcw':'pmp');C(x,y-.16,S.d+.02,.01,.075,'wht');C(x,y+.055,S.d+.02,.014,.02,x===1.465?'wht':'sky')}
  B(1.13,.66,y,.065,.07,'red',.2);put('b',.89,y+.018,.271,.24,.03,.002,'lbl');B(.77,.45,y,.245,.05,'lcw',.03);put('b',.5,y+.15,.081,.05,.05,.002,'sky');U(.62,.46,y,.045,.12,'tql',.14);C(.37,y,.22,.026,.075,'glass');C(.37,y+.072,.22,.024,.018,'blk');
  pc('Packets of plastic ware, lower shelf');/* flat packets lying on each other, and a clear bin */for(const[a,b,n]of[[-1.62,-1.97,4],[-1.99,-2.36,4],[-2.38,-2.74,3]])for(let i=0;i<n;i++){const o=((i*7+Math.round(a*10))%3)*.012;B(a-o,b-o,y+i*.083,.062,.25,'lcw',.04);put('b',(a+b)/2-o,y+i*.083+.06,.165,Math.abs(b-a)*.94,.014,.24,i%2?'hsr':'hpl');put('b',(a+b)/2-o,y+i*.083+.012,.292,Math.abs(b-a)*.5,.03,.002,'hsr')}
  U(-2.84,-3.32,y,.3,.27);B(-2.88,-3.28,y+.006,.2,.22,'lcw',.065);
  y=1.81;pc('Boxes, upper shelf left');T(1.92,1.67,y,.13,.25,'wht','lcw');T(1.905,1.81,y+.13,.13,.18,'crm','lbl');T(1.8,1.69,y+.13,.14,.18,'blk');put('b',1.745,y+.2,.212,.05,.06,.002,'wht');
  for(const[x,z,W,H]of[[1.63,.12,.075,.2],[1.6,.24,.07,.1],[1.535,.14,.08,.16],[1.52,.26,.07,.11],[1.46,.13,.075,.22],[1.45,.25,.075,.13]]){C(x,y,z,W,H,'glass');C(x,y+H,z,W*1.06,.006,'lcw')}
  T(1.42,1.15,y,.13,.24,'wht','lcw');put('b',1.18,y+.01,.272,.04,.11,.002,'cnb');T(1.435,1.305,y+.13,.165,.2,'lcw');T(1.3,1.105,y+.13,.135,.2,'wht','hpl');put('b',1.27,y+.16,.232,.024,.024,.002,'red');
  T(1,.81,y,.13,.24,'wht','lcw');put('b',.97,y+.03,.272,.024,.024,.002,'red');put('s',1.07,y,.16,.13,.24,.2,'glass');put('s',.92,y+.12,.15,.24,.14,.2,'glass');B(.99,.86,y+.13,.05,.15,'cyn',.07);
  for(let i=0;i<4;i++)N(.8-i*.112,.69-i*.112,y,.24,.24);B(.755,.375,y+.24,.24,.22,'wht');put('b',.565,y+.35,.252,.07,.08,.002,'sky');
  y=1.845;pc('Boxes, upper shelf middle');T(.24,-.155,y,.145,.25,'box');B(.24,-.19,y+.145,.23,.26,'hpl');put('b',.02,y+.33,.292,.06,.03,.002,'edge');put('b',.02,y+.27,.292,.36,.012,.002,'pmp');T(-.19,-.345,y,.155,.24,'wht');put('b',-.27,y+.09,.272,.15,.022,.002,'mpl');
  B(-.355,-.445,y,.2,.16,'crm',.05);put('b',-.35,y+.2,.13,.05,.006,.15,'crm',.5*sx);put('b',-.45,y+.2,.13,.05,.006,.15,'crm',-.5*sx);C(-.49,y,.15,.06,.34,'glass');C(-.49,y+.34,.15,.075,.125,'stl');
  U(-.57,-1.01,y,.16,.24);for(const[x,z,r]of[[-.68,.16,.4],[-.8,.2,-.35],[-.92,.14,.3],[-.75,.1,.6]])C(x,y+.04,z,.022,.2,'lcw',r);
  T(-1.12,-1.49,y,.22,.27,'box');put('b',-1.3,y+.03,.302,.23,.16,.002,'wood');put('b',-1.3,y+.095,.303,.22,.045,.002,'dkb');T(-1.05,-1.45,y+.22,.42,.27,'box');put('b',-1.2,y+.53,.302,.16,.1,.002,'lbl');
  pc('Boxes, upper shelf right');B(-1.53,-1.635,y,.24,.2,'lcw',.05);put('b',-1.58,y+.1,.252,.1,.03,.002,'hsr');for(const a of[-1.65,-1.76])N(a,a-.108,y,.185,.22);for(const a of[-2.08,-2.195,-2.31])N(a,a-.112,y,.24,.24);for(const a of[-2.43,-2.54,-2.65])N(a,a-.108,y,.18,.22);
  B(-2.79,-3.29,y,.19,.27,'lcw');put('b',-3.04,y+.03,.302,.4,.12,.002,'cyn');put('b',-3.04,y+.182,.166,.52,.014,.29,'pmp');
  T(-2.82,-3.2,2.13,.27,.26,'box');put('b',-3.07,2.21,.292,.085,.085,.002,'red',Math.PI/4);T(-2.84,-3.18,2.4,.15,.24,'box')}
 else{let y=1.44;
  pc('Boxes, lower shelf');for(let i=0;i<4;i++)T(-2.155+i*.111,-2.049+i*.111,y,.12,.22,'wht','hpl');for(let i=1;i<4;i++)T(-2.155+i*.111,-2.049+i*.111,y+.12,.12,.22,'wht','hpl');U(-2.155,-2.06,y+.12,.055,.14,'tql',.08);B(-2.15,-2.065,y+.125,.03,.13,'grn',.085);
  for(const q of[.004,.05])B(-1.93,-1.825,y+.24+q,.006,.06,'dst',.1);for(let i=0;i<5;i++)C(-1.92+i*.021,y+.244,.13,.014,.1,'glass');
  B(-1.7,-1.565,y,.075,.2,'mpl',.05);B(-1.685,-1.6,y+.075,.13,.12,'lcw',.09);put('b',-1.69,y+.1,.15,.03,.09,.1,'hsr',.12);put('b',-1.62,y+.2,.15,.07,.07,.1,'glass',-.4);B(-1.555,-1.485,y,.16,.2,'wht',.04);
  pc('Bottles, lower shelf');for(const[x,z,W,H,c]of[[-1.375,.25,.06,.14],[-1.33,.13,.085,.225],[-1.3,.26,.05,.105],[-1.235,.24,.05,.1],[-1.185,.2,.055,.135],[-1.1,.2,.055,.135],[-.68,.13,.055,.14],[-.475,.13,.075,.18,'grn'],[-.385,.13,.07,.18],[-.3,.13,.06,.145]])G(x,y,z,W,H,c||'cnb');
  for(let i=0;i<14;i++)G(-.925+i*.0562,y,.27-(i%3)*.006,.046,.1,'cnb',.3+(i*5%4)*.08);J(-.215,y,.13,.1,.225,'amb','blk','lbl');
  y=1.83;pc('Black instrument, middle shelf');B(-3.06,-2.61,y,.2,.32,'blk');put('b',-2.835,y+.2,.19,.41,.012,.28,'edge');put('b',-3,y+.05,.351,.075,.035,.002,'lbl');put('b',-3.01,y+.025,.351,.055,.015,.002,'lbl');
  pc('Things, middle shelf');for(const[x,c]of[[-2.28,'yel'],[-2.05,'org']]){C(x,y,.2,.15,.045,'glass');C(x,y+.002,.2,.135,.025,c);C(x,y+.045,.2,.156,.014,'stl')}C(-1.94,y,.22,.05,.012,'red');C(-1.94,y+.012,.22,.009,.09,'lcw');put('b',-1.94,y+.1,.22,.045,.012,.014,'lcw');
  T(-1.855,-1.685,y,.25,.24,'box');put('b',-1.745,y+.13,.272,.06,.04,.002,'lbl');for(const q of[0,.122]){B(-1.655,-1.49,y+q,.114,.2,'mpl',.05);put('b',-1.572,y+q+.028,.251,.13,.06,.002,'hpl');put('c',-1.545,y+q+.058,.256,.034,.018,.034,'blk',0,Math.PI/2);put('b',-1.572,y+q+.114,.15,.12,.008,.14,'edge')}
  /* a desiccator with its lid, and a glass tank */C(-1.375,y,.2,.19,.1,'glass');C(-1.375,y+.1,.2,.215,.014,'lcw');put('d',-1.375,y+.114,.2,.2,.09,.2,'glass');C(-1.375,y+.2,.2,.035,.045,'lcw');C(-1.07,y,.2,.2,.16,'glass');C(-1.07,y+.004,.2,.18,.05,'lcw');C(-1.07,y+.16,.2,.25,.012,'lcw');
  pc('Bottles, middle shelf');for(const x of[-.885,-.77,-.65,-.525,-.41,-.31,-.21])G(x,y,.2,.095,.2,'lcw',.5);
  y=2.195;pc('Boxes, top shelf');put('s',-1.26,y,.18,.18,.1,.22,'lcw');const K=(a,b,q,H,D)=>{B(a,b,y+q,H,D,'wht',.05);put('b',(a+b)/2,y+q,.05+D/2,Math.abs(b-a)+.002,H*.24,D+.003,'mpl')};K(-1.16,-1.02,0,.165,.22);K(-1.16,-1.02,.165,.12,.2);K(-1.01,-.87,0,.2,.22);K(-.855,-.735,0,.12,.22);K(-.855,-.735,.12,.07,.2);K(-.855,-.735,.19,.055,.18);
  for(const[x,W,H]of[[-.56,.24,.24],[-.4,.26,.21]]){put('s',x,y,.19,W,H,.26,'glass');put('s',x,y+.01,.19,W*.7,H*.6,.18,'lcw')}}
 pc('')}
