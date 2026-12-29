"use strict";
const Q=10n**24n,E=1000000n,b=48000n,J=20000,mesh=4000,ib=13,O=62;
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

const fixed=[1000000,-738788,512548,-326858,174132,168644,162787,156474,149630,142290,134215,125377,115568,104425,91679,-314392,162838,156626,149977,142894,135050,126411,117027,106167,93395,-301843,149953,143067,135455,127010,117765,107273,94750,-289172,135463,127246,118173,107783,95685,-276459,118099,107944,96063,-263697,96048,-250843,-237899,-224837,-211597,-198140,-184165,-178767,-173325,-167804,-161981,-155348,-148529,-141096,-131910,-122518,-106959,-92045,-70204,497441,-301934,156594,149999,143134,135515,127099,117881,107461,95025,-289318,143140,135710,127554,118564,108316,96240,-276557,127607,118836,108756,96789,-263745,108703,97026,-250873,-237867,-224746,-211472,-198017,-184071,-178800,-173355,-167698,-161817,-155247,-148557,-141202,-132068,-122837,-107472,-92959,-71217,482444,-276667,135532,127610,118833,108762,96940,-263821,118955,109206,97436,-250890,97490,-237873,-224695,-211365,-197879,-183970,-178806,-173430,-167774,-161818,-155066,-148372,-141052,-132006,-122811,-107470,-93094,-71788,467619,-251005,108996,97685,-237966,-224780,-211389,-197868,-183949,-178873,-173584,-167951,-161994,-155185,-148422,-141001,-131872,-122762,-107175,-93059,-71987,452963,-224878,-211501,-197938,-183986,-178908,-173669,-168040,-162130,-155315,-148429,-141030,-131651,-122456,-106907,-92857,-72066,438492,-198097,-184094,-178898,-173667,-168103,-162150,-155355,-148302,-140880,-131499,-122282,-106727,-92706,-71966,424217,-179016,-173689,-168144,-162152,-155418,-148381,-140687,-131274,-122087,-106539,-92568,-71865,410160,-168047,-162084,-155242,-148262,-140616,-131142,-121960,-106403,-92433,-71819,396597,-154956,-148052,-140484,-131093,-121882,-106290,-92330,-71753,383473,-140179,-130934,-121794,-106240,-92263,-71680,370703,-121534,-106159,-92216,-71624,358237,-92131,-71607,346213,334153,322002,309730,297393,284921,272313,259437,246664,233666,220972,208334,196040,189962,183970,178300,172505,166182,160426,154773,151045,145953,141224,136871,132015,-720702,482146,-289474,149919,143110,135700,127523,118484,108178,96045,-276779,135688,127784,119066,109015,97047,-263916,119090,109369,97531,-250981,97502,-237960,-224783,-211478,-198053,-184142,-178918,-173508,-167863,-161561,-155124,-148424,-140275,-132028,-119255,-107491,-93230,-61036,467324,-264039,127586,119121,109396,97685,-251067,109504,98109,-238001,-224813,-211444,-197944,-184042,-178918,-173605,-167959,-161682,-155328,-148503,-140231,-131998,-119302,-107852,-93448,-61683,452667,-238112,97924,-224911,-211523,-197967,-184044,-178977,-173735,-168151,-161851,-155530,-148703,-140481,-132215,-119307,-107860,-93491,-61758,438181,-211634,-198088,-184119,-179040,-173779,-168275,-161966,-155634,-148829,-140552,-132321,-119255,-107761,-93290,-61861,423880,-184263,-179092,-173740,-168270,-162043,-155651,-148817,-140400,-132187,-119135,-107654,-93237,-61772,409787,-173810,-168275,-162082,-155662,-148842,-140392,-131974,-118939,-107462,-93111,-61748,395935,-161948,-155579,-148677,-140248,-131813,-118810,-107380,-93006,-61676,382601,-148365,-140044,-131648,-118675,-107309,-92931,-61593,369733,-131333,-118454,-107147,-92883,-61549,357251,-106805,-92726,-61512,345149,-61409,333029,320831,308533,296064,283555,270977,258184,245412,232527,219734,207804,195456,189935,183909,178076,172127,166267,159847,153954,148131,144035,138658,133445,127631,-702890,452365,-251234,118731,109329,97919,-238139,98079,-224913,-211548,-198019,-184079,-178949,-173698,-167803,-161827,-155516,-147962,-140418,-129193,-118995,-107749,-85316,-61552,437903,-225065,-211665,-198095,-184132,-179041,-173778,-167964,-162022,-155696,-148227,-140733,-129603,-119644,-108000,-85737,-61903,423598,-198236,-184259,-179110,-173809,-168017,-162136,-155774,-148318,-140873,-129716,-119847,-108199,-85746,-62116,409477,-179187,-173819,-167962,-162130,-155819,-148250,-140817,-129547,-119728,-108105,-85827,-62063,395589,-167993,-162115,-155850,-148223,-140755,-129488,-119509,-107978,-85723,-62143,381961,-155686,-148129,-140543,-129260,-119291,-107827,-85669,-62095,368883,-140206,-128990,-119053,-107623,-85553,-62053,356311,-118668,-107329,-85309,-61949,344205,-84977,-61827,332036,319790,307473,295033,282397,269925,257090,244431,231709,219095,207083,194983,189429,183868,177722,171876,165595,159670,153146,147094,141054,136491,130622,123941,-685350,423174,-211994,-198422,-184435,-179249,-173686,-168145,-162267,-155375,-148521,-138680,-129893,-120153,-102103,-85956,-51210,409061,-184588,-179353,-173723,-168189,-162319,-155438,-148585,-138784,-130150,-120295,-102530,-86300,-51646,395126,-173735,-168144,-162255,-155397,-148550,-138665,-130035,-120173,-102372,-86389,-51806,381451,-162242,-155362,-148521,-138545,-129926,-120084,-102221,-86236,-51898,368074,-148345,-138401,-129651,-119810,-101975,-86165,-51822,355302,-129243,-119463,-101664,-85900,-51726,343099,-101271,-85631,-51530,330912,-51243,318637,306263,293913,281258,268663,256015,243307,231094,218325,206489,194297,189003,183356,177597,171289,165279,158606,152626,145975,139737,133407,128138,120800,-668080,394708,-179346,-173848,-168245,-161858,-155503,-146690,-138810,-130276,-115360,-102655,-77906,-51650,381023,-168202,-161806,-155426,-146586,-138811,-130121,-115337,-102596,-77989,-52088,367605,-155396,-146520,-138732,-130026,-115179,-102597,-77905,-52124,354537,-138501,-129806,-114882,-102224,-77697,-52046,342161,-114446,-101932,-77376,-51914,329884,-77126,-51728,317685,305239,292843,280356,267773,255314,242624,230381,217760,205789,193771,188375,182942,177046,171133,164633,158229,151413,145059,138264,131783,124971,117984,-651079,367205,-161746,-153666,-146460,-138733,-125863,-115171,-95544,-77764,-52017,354121,-146444,-138607,-125808,-115063,-95476,-77990,-52059,341513,-125477,-114840,-95151,-77703,-52072,329033,-94846,-77534,-51985,316752,-51676,304450,291995,279683,267129,254713,241954,229736,217107,205292,193049,187827,182358,176623,170574,164442,157501,150964,143734,137010,129877,122974,114718,-634346,340940,-135031,-125702,-109231,-95241,-77889,-41011,328285,-109033,-95273,-77754,-41148,315798,-77528,-40954,303576,291144,278776,266492,254097,241366,229096,216507,204624,192600,187204,181908,176127,170179,163904,157288,150160,143200,135580,128503,120550,112251,-617879,315179,-94938,-68504,-40750,302784,-40493,290526,278214,265891,253497,240795,228549,215848,204072,192045,186789,181427,175884,169784,163669,156890,150052,142420,135013,127015,119088,109653,-601677,290200,277877,265610,253190,240501,228237,215620,203802,191822,186554,181434,175852,169956,163621,157074,150081,142757,134635,126798,117882,86305,-585738,265428,253097,240344,228149,215571,203792,191768,186531,181443,176079,170169,164007,157213,150504,143029,132826,121943,100194,71299,-570061,240287,228108,215543,203803,191818,186507,181414,176064,170422,164254,157202,149681,139700,128613,112155,93556,53693,-554644,215468,203740,191793,186419,181220,175904,170244,163849,156210,146729,136240,122712,108793,84988,48693,-539486,191743,186266,181029,175388,169571,162597,153777,144435,132519,120658,104049,82713,40978,-524586,180265,174695,168178,160103,151963,141843,131469,118106,102383,78636,39330,-509941,166344,158996,150059,141021,130531,116902,100540,77286,36596,-495551,149119,140372,128643,115846,98848,75591,36276,-481413,127506,113535,97588,75188,32147,-467527,96668,71352,31452,-453890,26898,-440501,-427358,-414461,-401806,-389393,-377221,-365286,-353588,-342125,-330895,-319896,-309128,-298587,-288273,-278183,-268315,-258669,-249242,-240031,-231036,-222255,-213685,-205324,-197171,-189219,-181480,-151153,-111557,-59826,0,0],unit=fixed[0];
if(unit!==1000000||fixed.length!==records.length)throw Error("actual original coefficient table");const shift=38000;for(let i=0;i<fixed.length;i++)fixed[i]+=records[i].arr.length%2===0?-shift:shift;const t0=BigInt(fixed[0]);if(t0!==962000n)throw Error("new unit");
let minA=Q,maxA=0n;
for(let i=0;i<records.length;i++){let d=records[i],v=BigInt(fixed[i])*Q/E;d.w=[v,v];maxA=max(maxA,v,-v);
 if(d.arr.length===1){let g=t0*Q/E+v-Hroot(d.arr[0]*mesh);minA=min(minA,g);if(g<ce(5n*Q,10000n))throw Error("genuine singleton");}}
// Full signed reciprocal lcm book, grouped before the one-sided price.
const qmap=new Map(),qq=[],N=records.length;
for(let ii=0;ii<N;ii++)for(let jj=ii;jj<N;jj++){
 let a=records[ii],b=records[jj],s=times(mul(mul(a.w,b.w),mul(a.p,b.p)),ii===jj?1n:2n),i=0,j=0,grp=[];
 while(i<a.arr.length||j<b.arr.length){let k=Math.min(a.arr[i]||999,b.arr[j]||999),u=0,v=0;while(a.arr[i]===k){i++;u++}while(b.arr[j]===k){j++;v++}grp.push([k,u,v])}
 function qp(k,p){if(k===grp.length){let key=qq.join(","),o=qmap.get(key)||zero;qmap.set(key,add(o,mul(s,p)));return}
  let [z,u,v]=grp[k],m=Math.min(u,v),r=one;for(let l=0;l<u+v;l++)qq.push(z);
  for(let l=0;l<=m;l++){qp(k+1,mul(p,r));if(l<m){qq.pop();r=divint(div(times(r,BigInt((u-l)*(v-l))),ell[z]),BigInt(l+1))}}
  qq.length-=u+v-m
 }qp(0,one)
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
const t2=t0*t0,delta=E*E-t2,D=1000000n;
let mass=0n,last=0n,cells=0;
for(let z=0n;z<=252000n;z++){let u=z+1n;
 // numerator delta/E²−20(z/E)^3+48(z/E)^5 at left endpoint; C monotone over [0,.252].
 let num=delta*D**3n-20n*z**3n*D**2n+48n*z**5n;if(num<=0n)break;
 let den=D**3n*(D*D/4n-u*u);if(den<=0n)throw Error("defect denominator");
 mass+=ce(Q*num,den*D);cells++;last=z;
}
const defect=ce(mass*3391366285n,1000000000n),K=qUpper+defect;
const leg=K-4003718020178361958882558n+5944719253273781444725n;
const PJ=K-1875244167806276562110961n+5211268700096899564938n;
if(t2*27n<20n*E*E)throw Error("rank3 no-short obstruction");
const out={SW:String(SW),boxes:boxes.length,changed,calls,wallMax,maxTotal,maxE,minFirst,firstBandChecks,emin,maxMin,oldUpper:String(U0),oldLower:String(L0),upperGain:String(upperGain),lowerGain:String(lowerGain),qUpper:String(qUpper),qLower:String(qLower),newUnit:String(t0),t2:String(t2),defectMass:String(mass),defect:String(defect),cells,last:String(last),K:String(K),leg:String(leg),PJ:String(PJ),margin:String(minA),histograms:qmap.size,actualRef:iq.map(String),absoluteHarm:String(ab)};
if(out.histograms!==194009||out.boxes!==56546||out.changed!==2068||out.calls!==1574828||out.oldUpper!=="3623179813257412443985340"||out.upperGain!=="7307055864100137028094"||out.qUpper!=="3615872757393312306957246"||out.qLower!=="3498777671482540845239346"||out.t2!=="925444000000"||out.defectMass!=="35966496061745069906291"||out.defect!=="121975562133387508345164"||out.K!=="3737848319526699815302410"||out.leg!=="-259924981398388362135423"||out.PJ!=="1867815420420520152756387"||out.cells!==158294)throw Error("directed relaxed-obstacle receipts");console.log(JSON.stringify(out));
