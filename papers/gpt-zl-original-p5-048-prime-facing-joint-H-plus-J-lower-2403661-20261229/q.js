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

const fixed=[956354,-1373403,1035009,-534128,191699,114723,177453,126050,119148,-9952,-45369,-4460,-64381,43385,111709,-458885,8077,55572,83924,115686,53095,-64591,74283,-179808,52291,-450617,55532,-802,134006,-4809,43139,-4010,7862,-456652,120858,91525,-94375,-54869,59715,-456199,-6812,6513,-165484,-314628,-72232,-255508,-333109,-273125,-370715,-395767,-331845,-400607,-284145,-284834,-318042,-291327,-231618,-160159,-169143,-147216,-156142,4,54721,1012898,-337356,603,-4948,-34707,45898,47396,-14694,-86132,-109543,-391470,-53496,31230,14369,-83966,-52102,-32479,-409930,22500,-7066,9884,-424,-392844,-32877,-12705,-395804,-371707,-392428,-257255,-382355,-388709,-402524,-386457,-379123,-282547,-325979,-264904,-201602,-192876,-157939,-107452,-164615,-106126,991621,-346751,57535,34195,54329,-169798,-131986,-405222,101358,17912,-94153,-404974,-98073,-323816,-357397,-348197,-353194,-245201,-386650,-381233,-297900,-311546,-321447,-307742,-254729,-210199,-163943,-148050,-117378,-119930,965805,-375256,102011,-55480,-374418,-365200,-319272,-352803,-333070,-347208,-344775,-348055,-319831,-320868,-309978,-261307,-246430,-148311,-156098,-91613,-85710,940644,-238446,-340429,-238666,-334187,-266281,-319985,-346256,-212690,-305648,-277913,-280506,-195750,-213451,-156047,-145021,-135042,913997,-228092,-280182,-289220,-293542,-299098,-323267,-304356,-320258,-275761,-261636,-229183,-210160,-154997,-137775,885102,-163960,-255962,-318394,-272445,-292970,-282805,-300676,-266317,-249016,-208142,-142173,-149175,899373,-297908,-301702,-292211,-293613,-311030,-318426,-284378,-270459,-267547,-222362,891074,-289936,-302834,-302908,-324496,-320281,-282869,-258258,-247972,897397,-276274,-323353,-340983,-215193,-301971,-312199,899445,-331604,-327449,-348303,-257639,889684,-259986,-278215,879425,854219,824303,784279,744658,679492,641868,583991,565736,470453,330244,289940,258258,271570,217001,234664,190706,196026,186305,193019,176416,147720,122999,129455,133827,-1361633,967271,-428434,69540,165988,-24445,146930,72110,30828,58199,-455176,135518,-57714,129462,146005,-47201,-330187,-76141,19357,5219,-379753,44382,-362014,-362956,-362196,-355833,-270872,-347402,-353109,-357448,-289981,-259089,-229370,-230032,-107442,-115058,-105460,-43225,-133808,969816,-377530,46381,26181,35773,-23841,-381594,-77524,-12696,-369150,-337156,-263666,-275841,-352089,-350034,-362799,-335738,-301650,-332238,-306766,-284248,-239287,-201310,-168809,-130857,-46054,932120,-304111,-12904,-332029,-334022,-306528,-314006,-338712,-322700,-300887,-224943,-316913,-261625,-288433,-260658,-204845,-177478,-27923,-22171,904031,-294966,-289798,-292194,-289306,-268473,-316146,-299281,-304263,-283855,-276210,-255028,-236955,-199742,-145606,-112192,871185,-246767,-280479,-207050,-275484,-267538,-239325,-286431,-248691,-246109,-243364,-159907,-180855,-72834,865441,-200901,-281401,-265034,-268870,-263912,-265458,-253278,-185201,-242515,-190630,-176089,866436,-93974,-261452,-244274,-216336,-277512,-284032,-273919,-255705,-197995,862333,-99996,-282668,-302171,-253840,-293364,-299251,-199945,865338,-277573,-190534,-300135,-286466,-209011,864765,-309153,-318359,-259325,855702,-208845,838680,821799,790783,751557,709240,655440,607058,551723,518817,438338,367819,312712,282621,247928,219783,236028,206061,197136,181202,172350,154576,129823,143861,108369,-1353978,920607,-393899,122521,52209,87602,-346539,68102,-335307,-307329,-272778,-243598,-265088,-224818,-304351,-208060,-331489,-273223,-246353,-218504,-188322,-170993,-46826,-110808,904293,-363783,-324955,-270873,-237778,-297453,-298735,-298908,-239141,-293037,-307395,-285039,-262944,-173898,-190007,-144243,-121625,882966,-306074,-258740,-250415,-260993,-141390,-291945,-298508,-334502,-287401,-266062,-235459,-214518,-225617,-127981,835947,-243884,-229085,-218244,-226792,-245811,-240531,-237148,-245397,-175863,-214994,-125699,-164153,831549,-233326,-152807,-229078,-278924,-247894,-238513,-254427,-250164,-215551,-118928,828896,-222301,-245087,-245306,-240775,-219021,-211397,-254381,-225544,834140,-209685,-240944,-262955,-275952,-274482,-211071,835006,-272305,-297153,-285381,-281210,839434,-303293,-289776,828785,820924,796327,763922,723892,683915,625799,581379,540208,469831,376814,348860,317956,257993,268373,213815,216528,184185,191965,179430,174565,163111,136556,129554,-1353945,929436,-381556,-308161,-229133,-313003,-307938,-183423,-299880,-262810,-204327,-339663,-343538,-286973,-311926,-224183,-203267,863720,-336204,-312114,-265631,-261852,-169907,-255943,-254022,-270571,-251672,-235746,-152142,-189870,-184529,849745,-252644,-238759,-235054,-240631,-187341,-261289,-256282,-257017,-237540,-221516,-168639,815377,-177607,-223054,-221729,-169906,-236570,-253786,-250792,-226979,-216075,817654,-118763,-160496,-233947,-255957,-242388,-237327,-121141,817159,-293919,-252155,-234362,-264401,-167656,814876,-248416,-265427,-234710,819055,-286596,811774,801991,777255,745974,709658,671617,617444,566126,514960,493029,389567,272701,250972,260742,238723,222140,191636,211186,171253,157601,150710,111959,89570,-1342231,835649,-187952,-136339,-221536,-62945,-253267,-244523,-243183,-223768,-274283,-237903,-232639,-185287,798105,-204060,-191301,-206462,-212255,-206354,-228089,-229805,-206175,-204083,-153965,782878,-167574,-193263,-202292,-193300,-216028,-225287,-215274,-171073,787964,-191349,-225518,-137986,-188416,-229382,-135433,789618,-240077,-220792,-233139,-234672,789619,-228987,-253679,795585,786396,776156,754275,725011,682435,649894,577286,544616,533578,450362,379652,319877,221304,239695,227915,185574,199332,170499,161271,193886,111070,123276,-1316561,753125,-208629,-188435,-174783,-118194,-129268,-242069,-235421,-117201,-118655,743160,-112370,-177613,-138477,-189673,-130889,-191006,-195031,749276,-159539,-159531,-186565,-196813,-211751,749915,-190350,-165746,-188799,751282,-206845,757871,747112,740760,711434,685973,646649,612472,551366,505974,472589,432190,356039,281169,261226,239612,241639,196882,177285,177574,183310,111760,143404,-1318780,735801,-210284,-172356,-170014,-145056,-261616,-87857,738443,-164601,-82827,-180270,-207301,736475,-117802,-172905,740245,747578,737031,730948,705872,676827,638099,602610,545631,500448,455540,413287,364113,282090,257478,244327,188990,206619,181808,156960,126602,143753,-1334405,741904,-251614,-200353,-268777,742788,-168125,749230,751733,747371,734574,713817,686100,646295,613175,553509,508521,505876,508158,328333,233247,268793,216932,145407,155221,145759,150172,97779,-1344863,744112,749901,754333,746627,738273,711598,663825,652051,616157,554652,514342,463797,448964,340478,258314,215403,214434,160642,159588,144940,126939,-1357503,752272,760657,751146,745778,708211,698085,611793,598670,569174,524145,472730,415930,413773,253873,167441,201053,160992,142878,119893,-1368709,766888,760215,753609,717919,669890,635992,627957,567360,533968,485843,429748,287754,232590,208096,149645,150282,108321,-1366466,662292,691640,656897,657813,649731,539870,574137,532846,481295,425553,338412,231267,204974,155745,160938,-1361925,663248,642970,633329,606013,603663,543263,530927,479913,449529,314202,212204,153584,148987,-1342775,658100,613343,575591,580385,555056,511853,466711,413259,288700,168218,119330,-1315896,653556,524139,545325,532579,494991,446657,387638,243878,189971,-1278499,544885,530063,497785,464827,414919,404232,292756,-1240759,495301,467008,429117,387741,362883,-1180948,419852,386388,337053,-1132488,340158,-1076305,-1013718,-839111,-654971,-588474,-551978,-512890,-472713,-459671,-437550,-410766,-393792,-378122,-352339,-333838,-318354,-300417,-278555,-260287,-253873,-238969,-232426,-219152,-212646,-200341,-184416,-171023,-139815,-122535,-113975,-104661],unit=fixed[0];
if(fixed.length!==records.length)throw Error("actual coefficient table");const t0=BigInt(fixed[0]);if(t0!==956354n)throw Error("optimized unit");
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
console.log(JSON.stringify(out));
if(JSON.stringify(out)!==JSON.stringify({"histograms":194009,"boxes":56546,"changed":2068,"calls":1574828,"oldUpper":"8116371474594723252721182","oldLower":"7582135699984940492701423","upperGain":"19366040115222108623183","lowerGain":"32726589896449703022264","qUpper":"8097005434479501144097999","qLower":"7614862289881390195723687","iq":["671522881483936541256565","671522881483936610236652"],"ab":"4204117002027832192817077","iqerr":"1424444617319203","IQ":["7854851878603006340113785","7854851881604300567056704"],"t2":"914612973316000000000000","wallMax":[998000,1996000,29867653],"maxTotal":592000,"maxE":587645,"emin":49115,"minFirst":1000,"firstBandChecks":4451,"maxMin":187115}))throw Error("receipt mismatch");
