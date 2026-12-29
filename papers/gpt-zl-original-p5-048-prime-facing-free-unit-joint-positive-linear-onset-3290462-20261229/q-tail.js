"use strict";
const Q=10n**24n,E=1000000n,b=48000n,J=20000,mesh=4000,ib=13,O=119;
const min=(...z)=>z.reduce((a,b)=>a<b?a:b),max=(...z)=>z.reduce((a,b)=>a>b?a:b);
const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ce=(a,b)=>-fl(-a,b);
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]],neg=x=>[-x[1],-x[0]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>{let z=[x[0]*y[0],x[0]*y[1],x[1]*y[0],x[1]*y[1]];return [fl(min(...z),Q),ce(max(...z),Q)]},times=(x,n)=>n>=0n?[x[0]*n,x[1]*n]:[x[1]*n,x[0]*n],divint=(x,n)=>[fl(x[0],n),ce(x[1],n)];
function div(x,y){if(y[0]<=0n)throw Error("nonpositive interval divisor");return mul(x,[fl(Q*Q,y[1]),ce(Q*Q,y[0])])}
const one=[Q,Q],zero=[0n,0n];
function ln(a,b){a=BigInt(a);b=BigInt(b);if(a===b)return zero;if(a<b)throw Error("negative log argument");let x=a-b,y=a+b,l=0n,u=0n;for(let j=0;j<30;j++){let k=BigInt(2*j+1),N=2n*Q*x**k,D=k*y**k;l+=fl(N,D);u+=ce(N,D)}let k=61n;u+=ce(2n*Q*x**k*y*y,k*y**k*(y*y-x*x));return [l,u]}
function rootceil(x){if(x<0n)throw Error("negative root");let l=0n,u=1n;while(u*u<x)u*=2n;while(u-l>1n){let m=(u+l)>>1n;if(m*m>=x)u=m;else l=m}return x===0n?0n:u}
function Hroot(x){x=BigInt(x);let n=30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;return rootceil(ce(n*Q*Q,E**5n))}
function eMinusGamma(){let n=65536n,HL=0n,HU=0n;for(let i=1n;i<=n;i++){HL+=fl(Q,i);HU+=ce(Q,i)}let L=ln(2,1),gl=HL-16n*L[1]-ce(Q,2n*n),gu=HU-16n*L[0]-fl(Q,2n*n)+ce(Q,12n*n*n);if(gl<=0n||gu>=Q)throw Error("gamma");function expTrunc(x,k){let r=one,t=one;for(let j=1n;j<=BigInt(k);j++){t=divint(mul(t,[x,x]),j);r=j%2n?sub(r,t):add(r,t)}return r}return [expTrunc(gu,31)[0],expTrunc(gl,30)[1]]}
const emg=eMinusGamma(),V=[fl(emg[0]*E,b),ce(emg[1]*E,b)];
// A rigorous positive Rosen/DHR profile table (normalization F=omega+rho(s-1)/s etc).
const Rl=[],Ru=[],Sl=[0n],Su=[0n],Bl=[],Bu=[];
for(let i=0;i<=16*J;i++){let z=BigInt(i),j=BigInt(J);
 Ru[i]=i<=J?Q:ce(Su[i]-Su[i-J],z);Rl[i]=i<=J?Q:max(0n,fl(Sl[i]-Sl[i-J+1],z-1n));
 Su[i+1]=Su[i]+Ru[i];Sl[i+1]=Sl[i]+Rl[i];
 if(i<=2*J){Bl[i]=Q;Bu[i]=Q}
 else {Bl[i]=Bl[i-1]+fl(Bl[i-J-1],z-j);Bu[i]=Bu[i-1]+ce(Bu[i-J],z-j-1n)}
}
const pcache=new Map();
function prof(R){if(pcache.has(R))return pcache.get(R);if(R<=0)throw Error("ineligible physical residual");let r=BigInt(R),U,L=0n;
 if(r<=3n*b)U=ce(2n*Q*E,r);
 else{let i=Number(fl(r*BigInt(J),b)),j=Number(ce(r*BigInt(J),b));
   U=ce((Bu[j]+Ru[i-J])*E,r); // B(s)=s omega(s), and rho(s-1); normalized remaining /b.
 }
 if(r>2n*b){let i=Number(fl(r*BigInt(J),b)),j=Number(ce(r*BigInt(J),b));
  L=max(0n,fl((Bl[i]-Ru[i-J])*E,r)); // B_l at floor, rho_U at floor for lower.
 }
 let row=[U,L];pcache.set(R,row);return row
}
// Exact finite divisor support. d itself uses the real rounded log-prime labels.
// No unrough source nor growing-rank ideal identity.
const ell=Array.from({length:O+1},(_,i)=>i>=ib?ln(i,i-1):zero),records=[],cnt=new Int16Array(O+1),arr=[];
let G=zero,M=Array.from({length:O+1},()=>zero),Mat=Array.from({length:O+1},()=>Array.from({length:O+1},()=>zero));
function rec(k,t,p){
 records.push({arr:arr.slice(),p});G=add(G,p);for(let i of arr){M[i]=add(M[i],p);for(let j of arr)Mat[i][j]=add(Mat[i][j],p)}
 for(let j=k;j<=O-t;j++){cnt[j]++;arr.push(j);rec(j,t+j,divint(mul(p,ell[j]),BigInt(cnt[j])));arr.pop();cnt[j]--}
}
rec(ib,0,one);


const vc=[[0,0,1721],[1,13,-12290],[1,14,-9101],[1,15,-6344],[1,16,-4382],[1,17,-3114],[1,18,-1579],[1,19,-1512],[1,20,-1484],[1,21,-1459],[1,22,-1435],[1,23,-1412],[1,24,-1390],[1,25,-1366],[1,26,-1342],[1,27,-1319],[1,28,-1294],[1,29,-1271],[1,30,-1245],[1,31,-1222],[1,32,-1204],[1,33,-1174],[1,34,-1160],[1,35,-1133],[1,36,-1108],[1,37,-1087],[1,38,-1061],[1,39,-1041],[1,40,-1012],[1,41,-994],[1,42,-968],[1,43,-951],[1,44,-920],[1,45,-896],[1,46,-870],[1,47,-841],[1,48,-820],[1,49,-794],[1,50,-766],[1,51,-739],[1,52,-713],[1,53,-689],[1,54,-663],[1,55,-638],[1,56,-616],[1,57,-589],[1,58,-543],[1,59,-532],[1,60,-496],[1,61,-474],[1,62,-453],[1,63,-430],[1,64,-410],[1,65,-390],[1,66,-369],[1,67,-349],[1,68,-331],[1,69,-314],[1,70,-297],[1,71,-280],[1,72,-263],[1,73,-249],[1,74,-234],[1,75,-219],[1,76,-205],[1,77,-190],[1,78,-176],[1,79,-164],[1,80,-152],[1,81,-139],[1,82,-128],[1,83,-118],[1,84,-107],[1,85,-96],[1,86,-87],[1,87,-78],[1,88,-69],[1,89,-60],[1,90,-52],[1,91,-44],[1,92,-37],[1,93,-29],[1,94,-18],[1,95,-1],[1,96,-2],[1,97,-1],[1,98,0],[1,99,0],[1,100,0],[1,101,0],[1,102,0],[1,103,0],[1,104,0],[1,105,0],[1,106,0],[1,107,0],[1,108,0],[1,109,0],[1,110,0],[1,111,0],[1,112,0],[1,113,0],[1,114,0],[1,115,0],[1,116,0],[1,117,0],[1,118,0],[1,119,0],[2,26,107394],[2,27,106839],[2,28,109014],[2,29,110930],[2,30,113988],[2,31,115628],[2,32,118011],[2,33,120999],[2,34,123533],[2,35,126353],[2,36,128833],[2,37,131362],[2,38,133773],[2,39,136092],[2,40,137941],[2,41,139715],[2,42,141396],[2,43,142774],[2,44,144398],[2,45,144720],[2,46,145780],[2,47,145889],[2,48,146033],[2,49,146209],[2,50,145894],[2,51,145481],[2,52,144864],[2,53,144087],[2,54,143071],[2,55,141520],[2,56,140521],[2,57,138835],[2,58,136840],[2,59,135592],[2,60,132790],[2,61,130569],[2,62,128239],[2,63,125309],[2,64,122905],[2,65,119575],[2,66,116748],[2,67,112949],[2,68,108933],[2,69,105438],[2,70,100454],[2,71,95855],[2,72,90922],[2,73,86355],[2,74,80308],[2,75,75100],[2,76,69962],[2,77,65495],[2,78,60648],[2,79,57305],[2,80,52792],[2,81,47596],[2,82,43968],[2,83,40318],[2,84,35813],[2,85,30946],[2,86,26445],[2,87,23184],[2,88,18303],[2,89,13698],[2,90,9962],[2,91,6689],[2,92,2859],[2,93,1597],[2,94,1484],[2,95,217],[2,96,124],[2,97,71],[2,98,22],[2,99,0],[2,100,0],[2,101,0],[2,102,0],[2,103,0],[2,104,0],[2,105,0],[2,106,0],[2,107,0],[2,108,0],[2,109,0],[2,110,0],[2,111,0],[2,112,0],[2,113,0],[2,114,0],[2,115,0],[2,116,0],[2,117,0],[2,118,0],[2,119,0],[3,39,-230545],[3,40,-210961],[3,41,-212209],[3,42,-210542],[3,43,-236676],[3,44,-230044],[3,45,-239547],[3,46,-240268],[3,47,-246848],[3,48,-246368],[3,49,-249858],[3,50,-250751],[3,51,-254785],[3,52,-258303],[3,53,-260224],[3,54,-259109],[3,55,-264388],[3,56,-262707],[3,57,-264701],[3,58,-264961],[3,59,-264463],[3,60,-263469],[3,61,-262390],[3,62,-261318],[3,63,-260139],[3,64,-258435],[3,65,-255496],[3,66,-253452],[3,67,-251048],[3,68,-247330],[3,69,-244142],[3,70,-240661],[3,71,-236330],[3,72,-232680],[3,73,-227981],[3,74,-223010],[3,75,-218750],[3,76,-213033],[3,77,-207736],[3,78,-202393],[3,79,-196652],[3,80,-190198],[3,81,-184119],[3,82,-177631],[3,83,-170861],[3,84,-163842],[3,85,-156576],[3,86,-149458],[3,87,-141258],[3,88,-133279],[3,89,-125958],[3,90,-116825],[3,91,-109553],[3,92,-102062],[3,93,-94191],[3,94,-86560],[3,95,-79490],[3,96,-72179],[3,97,-64955],[3,98,-57241],[3,99,-49223],[3,100,-42285],[3,101,-35662],[3,102,-28483],[3,103,-21217],[3,104,-15086],[3,105,-6928],[3,106,-2530],[3,107,0],[3,108,0],[3,109,0],[3,110,0],[3,111,0],[3,112,0],[3,113,0],[3,114,0],[3,115,0],[3,116,0],[3,117,0],[3,118,0],[3,119,0],[4,52,53825],[4,53,57801],[4,54,85597],[4,55,114112],[4,56,151744],[4,57,184946],[4,58,232534],[4,59,245272],[4,60,256261],[4,61,254604],[4,62,253330],[4,63,256870],[4,64,265244],[4,65,280150],[4,66,295050],[4,67,305529],[4,68,303045],[4,69,305626],[4,70,307451],[4,71,320041],[4,72,324179],[4,73,318649],[4,74,303073],[4,75,312806],[4,76,313992],[4,77,311876],[4,78,304899],[4,79,302339],[4,80,299421],[4,81,294851],[4,82,289994],[4,83,285031],[4,84,278615],[4,85,272689],[4,86,266815],[4,87,260223],[4,88,251819],[4,89,245614],[4,90,238121],[4,91,229844],[4,92,222098],[4,93,214323],[4,94,205335],[4,95,197879],[4,96,189084],[4,97,180820],[4,98,171160],[4,99,161728],[4,100,152510],[4,101,142897],[4,102,132903],[4,103,122974],[4,104,112286],[4,105,102022],[4,106,90942],[4,107,80253],[4,108,73192],[4,109,64309],[4,110,56955],[4,111,48517],[4,112,39178],[4,113,30324],[4,114,20019],[4,115,10373],[4,116,64],[4,117,0],[4,118,0],[4,119,0],[5,65,-49828],[5,66,-49073],[5,67,-47106],[5,68,-43631],[5,69,-36605],[5,70,-27059],[5,71,-23481],[5,72,-19390],[5,73,-19334],[5,74,-25088],[5,75,-34262],[5,76,-42785],[5,77,-58188],[5,78,-74208],[5,79,-92706],[5,80,-110318],[5,81,-129064],[5,82,-148675],[5,83,-167011],[5,84,-183251],[5,85,-196234],[5,86,-207983],[5,87,-213259],[5,88,-222073],[5,89,-220473],[5,90,-225145],[5,91,-222803],[5,92,-226633],[5,93,-228581],[5,94,-231661],[5,95,-230109],[5,96,-226764],[5,97,-229323],[5,98,-226257],[5,99,-223368],[5,100,-220637],[5,101,-217094],[5,102,-211571],[5,103,-203735],[5,104,-194344],[5,105,-182808],[5,106,-170853],[5,107,-158290],[5,108,-152806],[5,109,-147228],[5,110,-142115],[5,111,-136505],[5,112,-130045],[5,113,-123281],[5,114,-116093],[5,115,-108180],[5,116,-99428],[5,117,-89286],[5,118,-77866],[5,119,-64869],[6,78,50008],[6,79,50049],[6,80,50171],[6,81,50429],[6,82,50943],[6,83,51787],[6,84,52642],[6,85,53501],[6,86,54137],[6,87,54434],[6,88,54188],[6,89,53203],[6,90,51416],[6,91,48791],[6,92,45464],[6,93,41594],[6,94,36941],[6,95,32148],[6,96,26773],[6,97,21643],[6,98,17097],[6,99,13143],[6,100,10209],[6,101,8588],[6,102,8064],[6,103,9156],[6,104,11440],[6,105,16479],[6,106,22235],[6,107,28557],[6,108,37189],[6,109,46092],[6,110,55888],[6,111,66792],[6,112,77892],[6,113,88302],[6,114,99095],[6,115,107936],[6,116,115924],[6,117,123143],[6,118,128574],[6,119,132478],[7,91,-50000],[7,92,-49998],[7,93,-49994],[7,94,-49982],[7,95,-49958],[7,96,-49914],[7,97,-49851],[7,98,-49774],[7,99,-49690],[7,100,-49612],[7,101,-49556],[7,102,-49543],[7,103,-49592],[7,104,-49723],[7,105,-49944],[7,106,-50257],[7,107,-50670],[7,108,-51177],[7,109,-51765],[7,110,-52391],[7,111,-53007],[7,112,-53556],[7,113,-53975],[7,114,-54185],[7,115,-54124],[7,116,-53704],[7,117,-52870],[7,118,-51556],[7,119,-49721],[8,104,50000],[8,105,50000],[8,106,50000],[8,107,50001],[8,108,50001],[8,109,50003],[8,110,50006],[8,111,50010],[8,112,50016],[8,113,50022],[8,114,50029],[8,115,50036],[8,116,50040],[8,117,50041],[8,118,50038],[8,119,50028],[9,117,-50000],[9,118,-50000],[9,119,-50000]];
const A=new Map(vc.map(([k,s,c])=>[k*200+s,BigInt(c)]));
if(A.get(0)!==1721n)throw Error("exact signed free unit");
const qmap=new Map();
for(let d of records){
 let k=d.arr.length,s=d.arr.reduce((a,b)=>a+b,0),a=A.get(k*200+s);
 if(a===undefined)throw Error("all grouped coefficients");
 qmap.set(d.arr.join(","),divint(times(d.p,a),E));
}
function vcap(x){let a=Math.floor((1000000+x)/2),b=Math.floor((32000000-34*x)/39),c=Math.floor((57000000-96*x)/64);return Math.min(a,b,c)}
function cap(x){
 let t=x.reduce((a,b)=>a+b,0),best=499980-t,full=0,p=0,n=x.length;
 for(let i=n-1;i>=0;i--){full=Math.max(full,p+2*x[i]);p+=x[i]}
 for(let mask=1;mask<(1<<n);mask++){
  let hi=0,lo=0,c=0,comp=0;for(let i=n-1;i>=0;i--){let z=x[i];if(mask>>i&1){hi+=z;lo+=z-mesh}else{comp=Math.max(comp,c+2*z);c+=z}}
  let d=Math.min(vcap(lo),vcap(hi))-51;if(d>full&&d>hi+comp)best=Math.max(best,d-t-10);
 }
 return best
}


const hlist=[[0,10000]];for(let h=10000;h<334000;h+=10000)hlist.push([h,Math.min(h+10000,334000)]);
const W=[[1,0,0],[0,1,2],[1,5,2],[16,73,39],[1,1,1]],P=[[0,1],[0,2],[1,2]].map(([i,j])=>{const vx=W.map(r=>r[i]),vy=W.map(r=>r[j]),vs=[];for(let r=0;r<W.length;r++)for(let s=r+1;s<W.length;s++){let det=vx[r]*vy[s]-vx[s]*vy[r];if(det)vs.push([r,s,det])}return {i,j,vx,vy,vs}});
function asgn(x){let z=new Set;function go(i,a,c,d){if(i===x.length){z.add((a*130+c)*130+d);return}let q=x[i];go(i+1,a+q,c,d);go(i+1,a,c+q,d);go(i+1,a,c,d+q)}go(0,0,0,0);return [...z]}
let boxes=[],calls=0,skips=[],stats=[],example=[],wallMax=[0,0,0],maxTotal=0,maxE=0,minFirst=Infinity,firstBandChecks=0;
for(let [k,s] of qmap){let x=k?k.split(",").map(Number):[],n=x.length;if(n>4)continue;let R=cap(x.map(a=>a*mesh));boxes.push({k,s,R,A:asgn(x),E:600000,fail:false})}
function band(h,H){
 let cache=new Map(),first=h===0?0:h-1000;
 function get(key){if(cache.has(key))return cache.get(key);calls++;
   let d=(key%130)*mesh,c=(Math.floor(key/130)%130)*mesh,a=Math.floor(key/16900)*mesh,tot=a+c+d;
   let C=[first-a,998000-2*H-c-2*d,1996000-218750-H-a-5*c-2*d,16*1996000-23*H-16*a-73*c-39*d,599000-tot];
   if(C.some(x=>x<0)){cache.set(key,0);return 0}
   let best=0,bestQ;
   for(let {i,j,vx,vy,vs} of P){
     if(h===0&&(i===0||j===0))continue; // first medium band keeps actual q1 bare unit, both live in q2,q3.
     let x0=Infinity,y0=Infinity;
     for(let k=0;k<W.length;k++){if(vx[k])x0=Math.min(x0,Math.floor(C[k]/vx[k]));if(vy[k])y0=Math.min(y0,Math.floor(C[k]/vy[k]));}
     if(x0+y0<=best)continue;
     function accept(x,y){if(x<0||y<0||!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||x+y<=best)return;for(let k=0;k<W.length;k++)if(vx[k]*x+vy[k]*y>C[k])return;
       let q=[a,c,d];q[i]+=x;q[j]+=y;
       if(q[0]>first||2*H+q[1]+2*q[2]>998000||218750+H+q[0]+5*q[1]+2*q[2]>1996000||23*H+16*q[0]+73*q[1]+39*q[2]>16*1996000||q.reduce((s,z)=>s+z,0)>599000)throw Error("HB true wall");
       best=x+y;bestQ=q;
     }
     accept(x0,0);accept(0,y0);for(let [r,s,det] of vs)accept(Math.floor((C[r]*vy[s]-C[s]*vy[r])/det),Math.floor((vx[r]*C[s]-C[r]*vx[s])/det))
   }
   if(bestQ){
      wallMax[0]=Math.max(wallMax[0],2*H+bestQ[1]+2*bestQ[2]);wallMax[1]=Math.max(wallMax[1],218750+H+bestQ[0]+5*bestQ[1]+2*bestQ[2]);wallMax[2]=Math.max(wallMax[2],23*H+16*bestQ[0]+73*bestQ[1]+39*bestQ[2]);if(h===0){if(bestQ[0]!==0)throw Error("first actual unit");firstBandChecks++}else minFirst=Math.min(minFirst,h-bestQ[0]);maxTotal=Math.max(maxTotal,bestQ.reduce((s,z)=>s+z,0));maxE=Math.max(maxE,best-10);
   }
   let E=Math.max(0,best-10);cache.set(key,E);return E
 }
 let live=0,fail=0,minE=600000,maxBandE=0;
 for(let x of boxes){if(x.fail)continue;let best=0;for(let key of x.A)best=Math.max(best,get(key));if(x.k==='49,50')example.push([h,H,best]);x.E=Math.min(x.E,best);if(x.E<=x.R||x.E<48000){x.fail=true;fail++;continue}live++;minE=Math.min(minE,x.E);maxBandE=Math.max(maxBandE,x.E)}
 stats.push([h,H,live,fail,minE,maxBandE,cache.size]);
}
for(let [h,H] of hlist)band(h,H);
let upperGain=0n,lowerGain=0n,by=Array.from({length:5},()=>[0,0n,0n]),changed=0,maxMin=0,emin=600000,book=[];
const SW=ce(Q*3391366285n*561462n,1000000000n*48000n);function upper(s,R){let [U,L]=prof(R);U=min(U,SW);return s[1]>=0n?ce(s[1]*U,Q):ce(s[1]*L,Q)}
function lower(s,R){let [U,L]=prof(R);U=min(U,SW);return s[0]>=0n?fl(s[0]*L,Q):fl(s[0]*U,Q)}
for(let x of boxes){if(x.fail)continue;let n=x.k?x.k.split(",").length:0,a=max(0n,upper(x.s,x.R)-upper(x.s,x.E)),b=max(0n,lower(x.s,x.E)-lower(x.s,x.R));upperGain+=a;lowerGain+=b;by[n][0]++;by[n][1]+=a;by[n][2]+=b;changed++;maxMin=Math.max(maxMin,x.E);emin=Math.min(emin,x.E);book.push([x.k,x.R,x.E])}

let U0=0n,L0=0n,ab=0n,iq=zero;for(let[k,s]of qmap){let x=k?k.split(",").map(Number):[],r=cap(x.map(a=>a*mesh));U0+=upper(s,r);L0+=lower(s,r);iq=add(iq,s);ab+=max(s[1],-s[0])}
const qUpper=U0-upperGain,qLower=L0+lowerGain;

const out={histograms:qmap.size,boxes:boxes.length,changed,calls,oldUpper:String(U0),oldLower:String(L0),upperGain:String(upperGain),lowerGain:String(lowerGain),qUpper:String(qUpper),qLower:String(qLower),wallMax,maxTotal,maxE,emin,minFirst,firstBandChecks,maxMin};console.log(JSON.stringify(out));if(JSON.stringify(out)!==JSON.stringify({"histograms":174903,"boxes":66350,"changed":2217,"calls":1380464,"oldUpper":"861609812333307202665717","oldLower":"800713427063579551496152","upperGain":"14867187364353985720","lowerGain":"5534054070514833391","qUpper":"861594945145942848679997","qLower":"800718961117650066329543","wallMax":[998000,1996000,29867653],"maxTotal":592000,"maxE":587645,"emin":49115,"minFirst":1000,"firstBandChecks":4181,"maxMin":187115}))throw Error('exact whole signed q receipts');const J0=4000,I0=22*J0+2,j0=BigInt(J0);
let tailsL=Array.from({length:9},()=>Array(I0+1).fill(0n)),tailsU=Array.from({length:9},()=>Array(I0+1).fill(0n));
let prevL=[],prevU=[];
for(let r=1;r<=20;r++){
 let B0L=[],B0U=[],P0L=[0n],P0U=[0n];
 for(let i=0;i<=I0;i++){
   if(r===1){B0L[i]=B0U[i]=i>=J0?Q:0n}
   else if(i<r*J0){B0L[i]=B0U[i]=0n}
   else{B0L[i]=fl(prevL[i-J0],j0);B0U[i]=ce(prevU[i-J0],j0);}
   for(let c=1;c<=Math.min(r,8);c++){tailsL[c][i]+=B0L[i];tailsU[c][i]+=B0U[i];}
 }
 for(let i=0;i<I0;i++){
   let l=0n,u=0n;if(i>=r*J0){l=fl(B0L[i]*j0,BigInt(i+1));u=ce(B0U[i+1]*j0,BigInt(i));}
   P0L[i+1]=P0L[i]+l;P0U[i+1]=P0U[i]+u;
 }prevL=P0L;prevU=P0U;
}

const means=Array.from({length:O+1},(_,i)=>i<ib?zero:[fl(Q*Q*BigInt(mesh),E*ell[i][1]),ce(Q*Q*BigInt(mesh),E*ell[i][0])]);
function densityU(c,l,u){l=max(l,BigInt(c)*b);if(u<l)return 0n;let j=Number(ce(u*j0,b));if(l<=0n)throw Error("bad residual T");return ce(tailsU[c][j]*E,l)}
function atMean(c,l,u){let i=Number(fl(l*j0*E,Q*b)),j=Number(ce(u*j0*E,Q*b));return [fl(tailsL[c][i]*Q,u),ce(tailsU[c][j]*Q,l)]}

const HS=10n**40n, z0=[0n,0n], h1=[HS,HS], f0=(a,b)=>fl(a,b),f1=(a,b)=>ce(a,b);
const hm=(x,y)=>{let z=[x[0]*y[0],x[0]*y[1],x[1]*y[0],x[1]*y[1]];return [fl(min(...z),HS),ce(max(...z),HS)]};
function hln(a,b){let x=BigInt(a-b),y=BigInt(a+b),l=0n,u=0n;for(let j=0;j<30;j++){let k=BigInt(2*j+1),N=2n*HS*x**k,D=k*y**k;l+=fl(N,D);u+=ce(N,D)}let k=61n;u+=ce(2n*HS*x**k*y*y,k*y**k*(y*y-x*x));return [l,u]}
let bin=[];
for(let j=13;j<=119;j++){
 let p0=hln(j,j-1),m=BigInt(2*j-1),p1=sub([HS/250n,HS/250n],divint(times(p0,m),500n));
 let p2=sub(divint(times(p0,m*m),250000n),[HS*m/125000n,HS*m/125000n]);
 if(p1[1]>0n||p2[0]<0n)throw Error("real reciprocal centered bin moments");
 bin[j]=[p0,p1,p2];
}
const mix=(x,y)=>[hm(x[0],y[0]),add(hm(x[0],y[1]),hm(x[1],y[0])),add(add(hm(x[0],y[2]),hm(x[2],y[0])),times(hm(x[1],y[1]),2n))];
const mz=()=>[z0,z0,z0],plus=(x,y)=>x.map((z,i)=>add(z,y[i]));
let groups=[{k:0,s:0,v:[h1,z0,z0]}],prev=Array(120).fill(null);prev[0]=[h1,z0,z0];
for(let k=1;k<=9;k++){
 let next=Array(120).fill(null);
 for(let s=13*k;s<=119;s++){let p=mz();for(let j=13;j<=s;j++){let w=prev[s-j];if(w)p=plus(p,mix(w,bin[j]));}p=p.map(x=>divint(x,BigInt(k)));
 if(p[0][0]<=0n)throw Error("true nonempty harmonic");
 next[s]=p;groups.push({k,s,v:p});
 }prev=next;
}
let M1=new Map,M2=new Map;
function ins(map,k,s,v,c,den){
 if(!c)return;let p=map.get(k*300+s)||[z0,z0,z0,z0,z0,z0,z0];
 p[0]=add(p[0],divint(times(v[0],c),den));p[1]=add(p[1],divint(times(v[1],c),den));
 p[2]=add(p[2],divint(times(v[2],c<0n?-c:c),den));let ix=c>0n?3:5,ac=c>0n?c:-c;p[ix]=add(p[ix],divint(times(v[0],ac),den));p[ix+1]=add(p[ix+1],divint(times(v[1],ac),den));map.set(k*300+s,p);
}
let triples=0;
for(let g of groups){
 let a=A.get(g.k*200+g.s);if(a===undefined)throw Error("true group mark");ins(M1,g.k,g.s,g.v,a,E);
 let list=[];for(let l of groups){if(g.s+l.s >119)continue;let c=A.get((g.k+l.k)*200+g.s+l.s);if(c===undefined)throw Error("real union coefficients");if(c!==0n)list.push({l,c,v:mix(g.v,l.v)});}
 for(let i=0;i<list.length;i++)for(let j=i;j<list.length;j++){
 let x=list[i],y=list[j],k=g.k+x.l.k+y.l.k,s=g.s+x.l.s+y.l.s;
 let c=x.c*y.c*(i===j?1n:2n);
 ins(M2,k,s,mix(x.v,y.l.v),c,E*E);triples++;
 }
}
function scale(x){return [fl(x[0]*Q,HS),ce(x[1]*Q,HS)]}

function moment(map){
 let sum=zero,errsum=0n,terms=0,seams=0;
 for(let [key,v] of map){
  let k=Math.floor(key/300),s=key%300,c=Math.max(1,7-k),tl=E-BigInt(s*mesh),tu=tl+BigInt(k*mesh),t0=tl+BigInt(k*mesh/2);
  if(tl<48000n)throw Error("real residual .048 floor");
  const m0=scale(v[0]),m1=scale(v[1]),m2=scale(v[2])[1],T=t=>t*Q/E;
  let val=zero,err=0n;
  function tay(d0,dp,G2){val=add(val,sub(mul(m0,d0),mul(m1,dp)));err+=ce(m2*G2,2n*Q);}
  function cum(c,l){
   if(tu<BigInt(c)*b)return;
   let lt=max(l,BigInt(c)*b),d0=atMean(c,T(t0),T(t0)),d1=t0>b?atMean(Math.max(1,c-1),T(t0-b),T(t0-b)):zero;
   let dp=divint(times(sub(d1,d0),E),t0);
   let C0=densityU(c,lt,tu),C1=densityU(Math.max(1,c-1),lt-b,tu-b),C2=densityU(Math.max(1,c-2),lt-2n*b,tu-2n*b);
   let G2=ce((C1+C2)*E*E,lt*(lt-b))+ce(2n*(C0+C1)*E*E,lt*lt);
   tay(d0,dp,G2);
  }
  if(tl>=2n*b)cum(c,tl);
  else{
    // Rank-one part is smooth 1/T on the entire true residual interval.
    if(c===1){
      let d0=[fl(E*Q,t0),ce(E*Q,t0)],dp=[fl(-E*E*Q,t0*t0),ce(-E*E*Q,t0*t0)];
      tay(d0,dp,ce(2n*E**3n*Q,tl**3n));
    }
    if(tu>2n*b&&c<=2){
      // f2(T)-h(T)/(2 b^2) is C1 across the sole genuine rank-two onset.
      // h(T)=(T-2b)+; its signed group integral uses positive/negative one-row moment Jensen and chord.
      seams++;
      let d0=zero,dp=zero,gc=[fl(E*E*Q,2n*b*b),ce(E*E*Q,2n*b*b)];
      if(t0>2n*b){
        let f2=sub(atMean(2,T(t0),T(t0)),atMean(3,T(t0),T(t0))),f1=[fl(E*Q,t0-b),ce(E*Q,t0-b)];
        d0=sub(f2,divint(times(gc,t0-2n*b),E));dp=sub(divint(times(sub(f1,f2),E),t0),gc);
      }
      const lt=2n*b,F=densityU(2,lt,tu),G2=ce(E**3n*Q,lt*(lt-b)**2n)+ce(2n*(ce(E*Q,lt-b)+F)*E*E,lt*lt);
      tay(d0,dp,G2);
      function hinge(i){
        let mm=scale(v[i]),zz=scale(v[i+1]),l=max(0n,sub(divint(times(mm,t0-2n*b),E),zz)[0]);
        let up=ce(max(0n,sub(divint(times(mm,t0-tl),E),zz)[1])*(tu-2n*b),tu-tl);
        if(up<l)throw Error("true hinge outward Jensen/chord");
        return [l,up];
      }
      val=add(val,divint(times(sub(hinge(3),hinge(5)),E*E),2n*b*b));
    }
    cum(Math.max(3,c),tl);
  }
  if(err<0n)throw Error("positive ordinary second moment");
  sum=add(sum,[val[0]-err,val[1]+err]);errsum+=err;terms++;
 }return {sum,errsum,terms,seams}
}
let L1=moment(M1),L2=moment(M2),U1=atMean(7,Q,Q);if(L2.sum[1]<0n)throw Error("ordinary variance upper");
let Eh=max(0n,ce(L1.sum[1]+rootceil(L2.sum[1]*U1[1]),2n));
const o={groups:groups.length,triples,first:L1.sum.map(String),second:L2.sum.map(String),U:U1.map(String),err1:String(L1.errsum),err2:String(L2.errsum),terms1:L1.terms,terms2:L2.terms,seams1:L1.seams,seams2:L2.seams,Eh:String(Eh)};
console.log(JSON.stringify(o));if(JSON.stringify(o)!==JSON.stringify({"groups":496,"triples":2418091,"first":["-1811446611723088899650","-1484940161447488431997"],"second":["1569975332053885970683","2816504446376607963438"],"U":["71953403688869395013547","72034404915081614902051"],"err1":"27612868353456362127","err2":"588133974216625971805","terms1":437,"terms2":1745,"seams1":0,"seams2":109,"Eh":"6379419095180012280145"}))throw Error('whole genuine ordinary high variance including onset');
