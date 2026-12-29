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

const fixed=[945484,-684223,460135,-275679,133151,123246,115109,106742,97870,88694,78868,68546,57865,46562,35206,-263619,115316,107180,98516,89555,79988,69727,58976,47513,35818,-251559,98030,89578,80150,70116,59452,48002,36315,-239610,79253,70153,59680,48281,36676,-227818,58430,48363,36896,-216259,36018,-204900,-193747,-182924,-172508,-162657,-153061,-145727,-138295,-130722,-122735,-114161,-105248,-95676,-85898,-75821,-65602,-55577,-45482,445290,-251496,106508,98295,89469,80049,70031,59387,48015,36380,-239694,89358,80454,70391,59777,48338,36611,-227930,70132,59814,48550,36893,-216381,48600,37020,-205053,-193939,-183126,-172702,-162773,-153175,-145917,-138471,-130736,-122685,-114229,-105526,-96142,-86406,-76355,-65925,-55828,-45514,430642,-227762,79306,70040,59776,48685,37179,-216347,59751,48637,37167,-205083,37401,-194027,-183240,-172793,-162868,-153234,-146104,-138699,-130957,-122821,-114206,-105557,-96394,-86838,-76840,-66404,-56066,-45736,416259,-204967,48959,37469,-194015,-183260,-172851,-162943,-153302,-146238,-138934,-131190,-123034,-114426,-105717,-96515,-87099,-77263,-66855,-56527,-46036,402112,-183119,-172848,-162973,-153344,-146342,-139073,-131404,-123244,-114615,-105903,-96750,-87356,-77535,-67244,-57003,-46554,388173,-162875,-153348,-146339,-139125,-131512,-123426,-114779,-106033,-96878,-87517,-77770,-67579,-57457,-47080,374386,-146184,-139013,-131463,-123440,-114892,-106124,-96893,-87509,-77813,-67731,-57775,-47566,360773,-131214,-123285,-114799,-106150,-96940,-87497,-77810,-67744,-57918,-47888,347346,-114481,-105940,-96868,-87490,-77786,-67723,-57908,-48017,334111,-96485,-87325,-77702,-67673,-57858,-47990,321119,-77434,-67569,-57802,-47941,308291,-57658,-47873,295735,283366,271181,259163,247192,235249,223398,211850,200680,190175,180147,170706,161170,154617,147885,141863,135291,128814,122338,115880,109321,103227,96657,88751,82935,-666137,430387,-239832,104353,88633,79413,69680,59446,48393,37005,-227646,78885,70010,59789,48659,36943,-216170,58615,48780,37215,-204913,36182,-193945,-183177,-172801,-162875,-153224,-146003,-138547,-130827,-122338,-114009,-105336,-95870,-86397,-75984,-65701,-55274,-44271,415987,-216075,69381,59552,48694,37177,-204966,48633,37097,-193978,-183259,-172859,-162951,-153330,-146194,-138840,-131089,-122634,-114374,-105619,-96063,-86664,-76378,-66294,-55655,-44547,401852,-193882,38075,-183244,-172905,-162997,-153393,-146366,-139068,-131364,-122860,-114644,-105954,-96472,-87078,-76677,-66632,-56194,-44867,387924,-172777,-163001,-153413,-146445,-139193,-131557,-123092,-114819,-106168,-96742,-87411,-77108,-67011,-56510,-45411,374178,-153373,-146394,-139161,-131607,-123222,-114983,-106263,-96861,-87561,-77319,-67305,-56855,-45793,360573,-138948,-131474,-123167,-115011,-106321,-96843,-87567,-77343,-67366,-57060,-46114,347156,-122884,-114836,-106239,-96819,-87495,-77344,-67414,-57118,-46314,333918,-105891,-96616,-87364,-77224,-67407,-57139,-46341,320860,-86982,-76970,-67225,-57099,-46316,308004,-66846,-56892,-46276,295356,-46082,282939,270648,258548,246616,234765,223089,211659,200415,189820,179779,170326,160800,154324,147881,141333,135048,128317,121555,114738,108149,101553,95051,88399,80145,-648325,401543,-205580,70914,48775,37983,-193773,36090,-183246,-172864,-162999,-153354,-146255,-138916,-130632,-122754,-114547,-105227,-96279,-85883,-76073,-66059,-54597,-43900,387629,-183080,-172870,-163020,-153424,-146434,-139136,-130888,-123017,-114802,-105567,-96733,-86453,-76719,-66507,-55074,-44382,373917,-163011,-153425,-146461,-139193,-131028,-123182,-114977,-105743,-96960,-86761,-77153,-66991,-55491,-44867,360330,-146346,-139098,-130976,-123226,-115042,-105785,-97006,-86844,-77297,-67219,-55772,-45110,346906,-130724,-123068,-114974,-105739,-96934,-86774,-77284,-67297,-55924,-45311,333659,-114652,-105540,-96764,-86618,-77147,-67255,-55981,-45414,320587,-96388,-86311,-76903,-67059,-55915,-45449,307677,-76425,-66696,-55649,-45335,295020,-55248,-45192,282553,270230,258071,246090,234263,222709,211423,200307,189675,179581,170071,160449,154026,147560,141009,134473,127878,121084,113961,106994,99945,93315,86355,79620,-630785,373595,-172836,-163024,-153407,-146384,-138596,-130825,-123044,-113977,-105657,-96195,-86619,-76897,-65743,-54936,-43064,360064,-153396,-146371,-138592,-130884,-123153,-114058,-105794,-96362,-86856,-77220,-66176,-55403,-43681,346624,-138400,-130717,-123066,-114026,-105735,-96319,-86817,-77249,-66295,-55599,-43866,333360,-122761,-113822,-105561,-96133,-86664,-77123,-66253,-55659,-43992,320289,-105211,-95847,-86395,-76899,-66080,-55605,-44039,307407,-85941,-76493,-65754,-55348,-43904,294709,-65249,-55021,-43704,282223,-43383,269876,257685,245719,233855,222348,211167,200175,189736,179517,169902,160210,153753,147287,140628,133938,127261,120290,113460,106226,98781,91522,84568,77178,-613515,346235,-145437,-138301,-130594,-122351,-113860,-104674,-95775,-86668,-75990,-65653,-54366,-43292,333020,-130344,-122160,-113710,-104534,-95654,-86576,-75925,-65698,-54507,-43472,319940,-113375,-104251,-95394,-86332,-75741,-65574,-54498,-43487,307060,-94960,-85940,-75377,-65270,-54272,-43391,294399,-74901,-64884,-53997,-43215,281871,-53587,-43026,269579,257326,245331,233506,222010,210960,200066,189709,179570,169842,160029,153561,147015,140306,133516,126652,119604,112499,105327,98009,90331,82669,75337,-596514,319508,-121225,-112036,-103645,-95114,-84769,-75147,-64629,-53981,-42757,306659,-103241,-94746,-84429,-74844,-64440,-53900,-42714,294069,-83968,-74446,-64100,-53662,-42599,281575,-63665,-53388,-42472,269257,-42101,257104,245049,233240,221734,210694,199860,189576,179546,169886,159941,153425,146857,140025,133183,126208,118919,111730,104254,96771,89229,81442,73316,-579781,293672,-93473,-83387,-73462,-63514,-52961,-41110,281244,-73069,-63267,-52821,-41098,268961,-52415,-40862,256848,244838,232983,221523,210437,199568,189353,179408,169852,159947,153354,146817,139972,132991,125929,118473,111013,103418,95598,87864,79832,71921,-563314,268595,-61959,-50947,-39910,256547,-39527,244638,232860,221328,210221,199313,189049,179172,169691,159867,153374,146867,140108,133048,125891,118355,110667,102715,94728,86635,78339,70110,-547112,244396,232668,221173,210007,199088,188779,178852,169433,159669,153297,146993,140285,133247,125990,118405,110659,102515,94131,85816,77153,68236,-531173,220929,209833,198869,188552,178574,169109,159396,153103,146959,140431,133453,126206,118504,110747,102541,93957,85221,76246,67146,-515496,198705,188382,178381,168859,159098,152849,146744,140354,133586,126429,118746,110833,102618,93937,84940,75346,65657,-500079,178245,168693,158874,152491,146392,140077,133454,126474,118900,111008,102619,93943,84824,75033,64870,-484921,158747,152183,145978,139489,133093,126231,118703,110897,102181,93507,84329,74159,63571,-470021,145159,138988,132566,125321,118213,110015,101903,93180,83475,73809,62780,-455376,131288,124575,116529,109167,101232,91817,82766,72517,62190,-440986,114973,107596,98818,90567,80587,71075,61091,-426848,97077,88406,79150,69730,58870,-412962,77102,66643,56639,-399325,53718,-385936,-372793,-359896,-347241,-334828,-322656,-310721,-299023,-287560,-276330,-265331,-254563,-244022,-233708,-223618,-213750,-204104,-194677,-185466,-176471,-167690,-159120,-150759,-142606,-134659,-126916,-119374,-112032,-104888,-97939,-82878],unit=fixed[0];
if(fixed.length!==records.length)throw Error("actual coefficient table");const t0=BigInt(fixed[0]);if(t0!==945484n)throw Error("optimized unit");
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
const PJ=K-1894492012432029755405785n+5211268700096899564938n;
if(t2*27n<20n*E*E)throw Error("rank3 no-short obstruction");
const out={SW:String(SW),boxes:boxes.length,changed,calls,wallMax,maxTotal,maxE,minFirst,firstBandChecks,emin,maxMin,oldUpper:String(U0),oldLower:String(L0),upperGain:String(upperGain),lowerGain:String(lowerGain),qUpper:String(qUpper),qLower:String(qLower),newUnit:String(t0),t2:String(t2),defectMass:String(mass),defect:String(defect),cells,last:String(last),K:String(K),leg:String(leg),PJ:String(PJ),margin:String(minA),histograms:qmap.size,actualRef:iq.map(String),absoluteHarm:String(ab)};
if(out.histograms!==194009||out.boxes!==56546||out.changed!==2068||out.calls!==1574828||out.oldUpper!=="3508641197590485681044817"||out.upperGain!=="7366844181248295822150"||out.qUpper!=="3501274353409237385222667"||out.qLower!=="3349844851123905468850717"||out.t2!=="893939994256"||out.defectMass!=="58148870175033940446393"||out.defect!=="197204117822452154360596"||out.K!=="3698478471231689539583263"||out.leg!=="-299294829693398637854570"||out.PJ!=="1809197727499756683742416"||out.cells!==179104||out.margin!=="649061313117092748491")throw Error("directed optimized relaxed-obstacle receipts");console.log(JSON.stringify(out));
