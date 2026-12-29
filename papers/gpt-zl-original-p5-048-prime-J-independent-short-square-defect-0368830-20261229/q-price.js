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

const fixed=[121275,-328548,248849,-109103,22482,-8756,6718,-6852,-6816,-42906,-40694,-29678,-41937,-19589,-15505,-87908,-38557,-28952,-26254,-27278,-41956,-72839,-37230,-84885,-51030,-100887,-21864,-40385,-24976,-39000,-53844,-40570,-60762,-84219,-15143,-40339,-61796,-64939,-46142,-83565,-49853,-46776,-102527,-37481,-44981,-17632,-42503,-18123,-58485,-57893,-22568,-49919,-4520,-5387,-29014,-32247,-7909,5902,-26298,-3349,-24402,153,20168,243401,-48357,-26651,-43971,-60386,-46459,-34758,-44288,-31994,-76286,-64222,-53094,-62303,-46195,-66675,-78587,-58765,-76609,-48550,-68757,-51891,-76562,-75793,-50463,-57417,-73570,-62132,-75297,-27418,-48249,-51523,-38401,-37156,-35671,1417,-28802,-9581,1865,-3905,-14900,-1479,-44046,-19644,235667,-52542,-22812,-50823,-47630,-69515,-92653,-70896,-26708,-68701,-67170,-69220,-50363,-48675,-54745,-58628,-43615,140,-49138,-32409,-10907,-15812,-9568,-30718,-6124,-828,-826,-12212,-13229,-33878,228092,-80926,-10381,-47726,-61715,-68963,-44734,-59692,-38204,-34777,-33240,-22716,-19295,-10212,-11839,-923,3861,-952,-431,3240,4999,219128,-17130,-59715,-25569,-68171,-29190,-24482,-41367,24471,-26818,7352,-17542,19095,-8798,26974,-17,-30179,213810,-19417,-38278,-35733,-34109,-25284,-44550,-17858,-45068,-726,-11551,-9848,980,200,-20582,199182,1691,-27568,-34699,-11652,-28998,-9526,-29525,8985,14528,29220,32581,0,202578,-36955,-31138,-36776,-32674,-38711,-13572,-5395,14748,-22,-35085,184601,-26515,-18305,-18354,-13959,-2891,3578,-692,-9611,184011,15242,-29608,-10986,39320,4263,-7142,183964,-30593,-81,-8168,48508,167053,-223,36551,169222,150602,148592,143933,140344,125029,130528,122312,132583,124266,109024,104415,98638,100013,83845,88365,71159,78023,71505,74891,69595,59804,48799,51774,53928,-329980,232700,-84797,-800,-5081,-32394,-17286,-8894,-7864,-15728,-86931,-13177,-36808,-25488,-35944,-49852,-56477,-89708,-48213,-31344,-62378,-26509,-75345,-78020,-74779,-45438,-33353,-39507,-24634,-28463,-3795,7448,-151,-6251,33346,13644,82,-210,-30908,233294,-74182,-18807,-51934,-42314,-52801,-65917,-49810,-76775,-65210,-58852,-35013,-40027,-50762,-42525,-37987,-23833,-20513,-28849,-19194,-30901,-805,-22148,-17453,-18238,-30,220602,-48512,-20777,-50846,-66829,-50350,-53693,-45308,-42509,-10339,22012,-9773,588,-6745,-25843,7177,-2577,58304,25650,210974,-44904,-52166,-41970,-56413,-25427,-18869,-21087,-17853,466,-16086,-13882,-13576,-28582,132,22972,209332,-41916,-47541,-9295,-41690,-23544,5100,-14687,-4457,-816,-13778,31361,3564,20509,202228,-24940,-43805,-26429,-20823,3946,-120,15784,32466,-20388,29499,-1,201753,27052,-32285,-986,15081,-20468,-3226,-36596,-18168,24466,182085,39117,-18617,-20,39366,-181,-15480,46889,179675,-14087,35258,-12497,-10064,30667,168083,-10200,-14884,46108,159254,11523,149144,157816,139545,138214,127333,129543,118306,106932,124312,114032,113457,109450,96105,89787,81143,89235,76832,77518,70310,67265,63235,50844,58874,43253,-329770,220222,-89614,-853,-30447,-27397,-55469,-26831,-54576,-47407,-34528,-20579,-39186,-19589,-24468,16259,-29309,-145,-5653,18175,28814,-3516,49753,-26696,212465,-67073,-51720,-47725,-24414,-38594,-38153,-22263,9999,-15381,-17543,-8583,-2430,5416,1,-14,-5783,206774,-63712,-39444,-30750,-38217,12611,-17700,-26916,-23711,-24428,-8756,-15411,20182,-9602,8932,193865,-29080,-28871,-18619,-22250,-8482,-16891,-565,2108,47627,157,34995,-203,188974,-28520,14867,-19019,-14096,-16035,-2041,-13328,-11737,10272,60317,178852,-8535,-17848,-18609,692,24890,60857,7514,29379,179647,-2947,3176,-1191,-9227,-7885,42993,168826,-3959,-16676,-1294,-10928,164172,-16378,-61,154299,150843,141311,135792,136640,122984,119624,113548,118538,107431,99910,110198,113181,88890,100621,80505,79906,69452,73592,72340,66401,64685,55572,54872,-328066,224964,-97784,-43507,-35279,-53936,-56865,8459,-29283,10018,1219,-21311,-27233,-5830,-59279,9989,-48822,200335,-64836,-59408,-34339,-46062,9606,-8101,29,-14005,328,14309,55481,1855,-23998,203070,-38221,-35967,-33801,-28948,12649,-23599,-5404,-29916,12439,23657,24707,182414,163,-22819,-15312,41854,1679,25,-11543,-9244,-2365,179608,50708,32123,-16622,-2034,15707,7868,51491,170961,-17703,-9802,21299,-14,69662,156909,4902,-241,49971,149568,10794,146811,141744,135364,120090,146908,127403,142749,111615,109574,110489,98628,82186,81543,92971,88363,88167,72163,81845,64351,60091,57735,40911,33695,-325115,190714,3539,21637,-17325,19399,-37295,-5449,-2851,-797,-18566,-2205,-17951,-24,187879,-32393,-24339,-43292,-31441,-3966,-15601,-153,17959,3579,43355,171899,1474,-22548,-12752,10098,8942,9527,-10478,35258,184026,-14936,-15975,25188,30162,-220,65961,169425,-26283,8390,-4898,30,150201,43211,6664,151401,145672,145074,131897,136807,122043,137164,93340,115239,120825,95569,94521,103295,74877,80115,79588,69910,75828,65555,62798,78242,38871,47321,-320910,167920,-18566,-9501,2,22123,42274,-10157,-2491,28596,68328,165653,25301,-10600,12078,93,38175,23,380,163350,-3752,388,-11940,22881,-8420,160939,-9499,27737,27062,142053,19767,149823,135565,145382,116770,117647,115541,129077,114745,98371,101522,96401,88171,86503,85635,87092,90795,73904,65279,65576,71897,39483,51899,-316016,163042,-25980,-11105,186,24300,-22522,46847,152660,34329,74286,-4825,-443,144669,27076,15241,135297,140190,129452,132007,128998,121336,106307,113119,110483,103241,105316,78650,85009,85208,93139,89898,59884,84454,70850,58125,49556,56592,-314363,147300,-896,-13548,-28401,147534,53703,150674,139165,146505,111311,125705,115173,98367,128886,94847,90631,111126,108990,74183,71349,93895,71219,51135,57196,54148,61527,34011,-309663,151752,133347,128785,122108,116130,108449,110785,104158,118106,93639,89107,92688,102433,86921,81481,70656,74035,57532,70436,56726,52086,-306117,125553,132897,121472,121376,116000,121227,107874,97008,100942,103228,83338,72028,104671,79032,51474,74390,60153,59145,44426,-301646,121189,126502,118429,114788,105092,88507,95659,87842,89307,95238,87875,61150,80850,72686,52479,67530,33398,-297035,103105,107529,112226,114825,116012,79014,85298,88862,75151,54360,78127,68737,81593,54032,63333,-292076,113793,101099,98307,90749,90329,77137,101849,73886,95596,74512,66431,39765,54376,-286146,102200,109911,90955,83238,80959,75590,75383,75499,69991,44343,32742,-279063,105106,71444,73752,87178,92074,80400,39215,44708,59767,-271681,89921,83848,66492,90568,60954,78303,57108,-265807,59647,73187,49281,52942,56451,-258124,85589,69112,49508,-249624,36075,-242359,-236156,-226839,-219198,-210944,-203428,-195115,-186108,-178705,-170817,-163012,-155646,-148532,-139072,-131050,-122817,-114908,-106214,-99261,-97544,-91280,-88029,-82193,-77896,-72290,-65596,-59324,-51328,-43007,-34540,-19583],unit=fixed[0];
if(fixed.length!==records.length)throw Error("actual coefficient table");const t0=BigInt(fixed[0]);if(t0!==121275n)throw Error("optimized unit");
let minA=Q,maxA=0n;
for(let i=0;i<records.length;i++){let d=records[i],v=BigInt(fixed[i])*Q/E;d.w=[v,v];maxA=max(maxA,v,-v);
 }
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

const iqerr=ce(ab*Ru[190000]*E,Q*504000n), iqBase=mul(iq,V), IQ=[iqBase[0]-iqerr,iqBase[1]+iqerr],t2=t0*t0*Q/(E*E);
const out={histograms:qmap.size,boxes:boxes.length,changed,calls,oldUpper:String(U0),oldLower:String(L0),upperGain:String(upperGain),lowerGain:String(lowerGain),qUpper:String(qUpper),qLower:String(qLower),iq:iq.map(String),ab:String(ab),iqerr:String(iqerr),IQ:IQ.map(String),t2:String(t2),wallMax,maxTotal,maxE,emin,minFirst,firstBandChecks,maxMin};
const checks={"histograms":194009,"boxes":56546,"changed":2068,"calls":1574828,"oldUpper":"888144613401845567335209","oldLower":"841777789230330738753002","upperGain":"2244131024240054946695","lowerGain":"3880330112390540906645","qUpper":"885900482377605512388514","qLower":"845658119342721279659647","iq":["73985959723156681745002","73985959723156748712024"],"ab":"168530038646328736343684","iqerr":"57101575976732","IQ":["865419140304646694885829","865419140435641971504774"],"t2":"14707625625000000000000","wallMax":[998000,1996000,29867653],"maxTotal":592000,"maxE":587645,"emin":49115,"minFirst":1000,"firstBandChecks":4451,"maxMin":187115};for(let [k,v]of Object.entries(checks))if(JSON.stringify(out[k])!==JSON.stringify(v))throw Error('true q receipt '+k);console.log(JSON.stringify(out));
