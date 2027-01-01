'use strict';
// GPT and ZL. Complete actual initial-contiguous marks, true parity harmonic tails and monotone full-floor edge net.
const Q=10n**24n,ceil=(a,b)=>(a+b-1n)/b,cache=new Map();
function logB(i,j){const key=i+","+j;let r=cache.get(key);if(r)return r;let p=BigInt(j),q=BigInt(i),a=p-q,d=p+q,num=a,den=d,L=0n,U=0n;for(let k=1n;k<=39n;k+=2n){L+=2n*Q*num/(k*den);U+=ceil(2n*Q*num,k*den);num*=a*a;den*=d*d;}U+=ceil(2n*Q*num*d*d,41n*den*(d*d-a*a));r=[L,U];cache.set(key,r);return r;}
const HL=[Array(2501).fill(0n),Array(2501).fill(0n)],HU=[Array(2501).fill(0n),Array(2501).fill(0n)],counts={},skipped={};
function record(par,tag,bins,mult,v){counts[tag]=(counts[tag]||0)+1;if(!v){skipped[tag]=(skipped[tag]||0)+1;return;}if(v<=2||v>2500)throw Error('v');let l=Q,h=Q;for(let [a,b] of bins){let [lo,hi]=logB(a,b);l=l*lo/Q;h=ceil(h*hi,Q);}l/=BigInt(mult);h=ceil(h,BigInt(mult));HL[par][v]+=l;HU[par][v]+=h;}
function cap(t1,t2,w,max=2475){return Math.min(max,Math.floor((9998-t2-2*w)/2),Math.floor((32*(19998-t1-5*t2-2*w)-70000)/32),Math.floor((16*(19998-t1)-73*t2-39*w)/23));}
function verify(t1,t2,w,v){const l=t1+2;if(v<=l||l-t1<2||10000-2*v-t2-2*w<2||32*(20000-v-t1-5*t2-2*w)-70000<64||16*(20000-t1)-23*v-73*t2-39*w<32)throw Error('margin');}
const sumsByK={};for(let k of [2,3,4,5,6,7])sumsByK[k]=new Int32Array(1<<k);
function initial(bins){
 let r=bins.length,all=(1<<r)-1,ss=sumsByK[r],max=2475;
 for(let q=1;q<=all;q++){let b=q&-q;ss[q]=ss[q^b]+bins[31-Math.clz32(b)][1];}
 let end=0;for(let b=1;b<all;b++){let t2=ss[b],w=ss[all^b]+11,v=cap(0,t2,w);if(v>2){verify(0,t2,w,v);end=Math.max(end,v);}}
 if(!end)return 0;
 let masks=[];for(let a=1;a<all;a++)if(ss[a]+2<max)masks.push(a);masks.sort((a,b)=>ss[a]-ss[b]);
 for(let a of masks){let t1=ss[a],l=t1+2;if(l>end)break;let rem=all^a,best=0;for(let b=(rem-1)&rem;b;b=(b-1)&rem){let c=rem^b,t2=ss[b],w=ss[c]+11,v=cap(t1,t2,w);if(v>l&&v>best){verify(t1,t2,w,v);best=v;}}if(best>end)end=best;}
 return end;
}
function mult(ids){let c=1,d=1;for(let j=1;j<ids.length;j++){if(ids[j]===ids[j-1])c*=++d;else d=1;}return c;}
const old3patterns=[[[990,1000],[1890,1900],[2990,3000]],[[100,110],[1690,1700],[3890,3900]],[[90,100],[1790,1800],[3890,3900]]],ov=(a,H,I)=>a<=I[1]&&a+H>=I[0];
let excl=0;
for(let a=20;a<3000;a+=10)for(let b=a+10;b<4000;b+=10)for(let c=b+10;c<4900;c+=10){
 if(a+b+c<5241)continue;if(cap(a+10,b+10,c+21)<=a+12)continue;
 if(old3patterns.some(P=>ov(a,10,P[0])&&ov(b,10,P[1])&&ov(c,10,P[2]))){excl++;continue;}
 let bins=[[a,a+10],[b,b+10],[c,c+10]],v=initial(bins);record(1,'three',bins,1,v);
}
if(counts.three!==882889||excl!==81)throw Error('three counts');
const allBins=[[20,30],[30,40],[40,50]];for(let i=50;i<4500;i+=50)allBins.push([i,i+50]);const n=allBins.length,lo=allBins.map(x=>x[0]),up=allBins.map(x=>x[1]);
for(let i=0;i<n;i++)for(let j=i;j<n;j++)for(let k=j;k<n;k++)for(let l=k;l<n;l++)for(let m=l;m<n;m++){
 let E=lo[i]+lo[j]+lo[k]+lo[l]+lo[m],U=up[i]+up[j]+up[k]+up[l]+up[m];if(E<5250||U+11>6000)continue;
 let ids=[i,j,k,l,m],bins=ids.map(x=>allBins[x]),v=initial(bins);if(v)record(1,'five',bins,mult(ids),v);
}
if(counts.five!==695531)throw Error('five count '+counts.five);
const small=allBins.filter(x=>x[1]<=500),largeA=[],largeB=[];for(let i=500;i<4500;i+=100)largeA.push([i,i+100]);for(let i=500;i<4500;i+=50)largeB.push([i,i+50]);
function run7(k,tag,big){
 function rec(start,ids){
  if(ids.length<k){for(let i=start;i<small.length;i++)rec(i,[...ids,i]);return;}
  let low=ids.map(x=>small[x]),el=low.reduce((a,b)=>a+b[0],0),eu=low.reduce((a,b)=>a+b[1],0);
  function box(js){let hi=js.map(x=>big[x]),E=el+hi.reduce((a,b)=>a+b[0],0),U=eu+hi.reduce((a,b)=>a+b[1],0);if(E<5250||U+11>6000)return;let bins=[...low,...hi],v=initial(bins);if(v)record(1,tag,bins,mult(ids)*mult(js),v);}
  for(let i=0;i<big.length;i++){if(k===6)box([i]);else for(let j=i;j<big.length;j++)box([i,j]);}
 }rec(0,[]);
}
run7(5,'sevenA',largeA);run7(6,'sevenB',largeB);if(counts.sevenA!==184495||counts.sevenB!==40070)throw Error('seven counts');
function even(k,H){
 const tag='even'+k,patterns=[[[1930,1940],[4000,4010]],[[1948,1949],[4021,4022]],[[1850,1860],[3890,3900]]];let excl=0,init=0;
 function rec(xs,E){
  if(xs.length<k){for(let x=xs.length?xs.at(-1)+H:H;x<4500;x+=H){if(E+x+(k-xs.length)*H+11>6000)break;rec([...xs,x],E+x);}return;}
  if(E<5250||E+k*H+11>6000)return;init++;let bins=xs.map(x=>[x,x+H]),v=initial(bins);if(!v)return;
  if(k===2&&patterns.some(P=>ov(xs[0],H,P[0])&&ov(xs[1],H,P[1]))){excl++;return;}
  record(0,tag,bins,1,v);
 }rec([],0);let exp={2:[439,5,209],4:[86829,0,64173],6:[1540,0,1316]}[k];if([init,excl,counts[tag]].join('/')!==exp.join('/'))throw Error('even count');
}
even(2,50);even(4,50);even(6,100);
const small9=[[20,30],[30,40],[40,50],[50,100],[100,200],[200,300],[300,400],[400,500]];
function alloc9(ids){let hi=ids.reduce((a,b)=>a+small9[b][1],0),base=hi+1,pairs=new Set([0]);for(let id of ids){let w=small9[id][1],next=new Set();for(let val of pairs){next.add(val);next.add(val+w*base);next.add(val+w);}pairs=next;}return [...pairs].map(v=>[Math.floor(v/base),v%base]);}
function run9(k,tag,big){
 function rec(start,ids){
  if(ids.length<k){for(let i=start;i<small9.length;i++)rec(i,[...ids,i]);return;}
  let low=ids.map(x=>small9[x]),el=low.reduce((a,b)=>a+b[0],0),eu=low.reduce((a,b)=>a+b[1],0),alloc=alloc9(ids);
  function box(js){let hi=js.map(x=>big[x]),E=el+hi.reduce((a,b)=>a+b[0],0),U=eu+hi.reduce((a,b)=>a+b[1],0);if(E<5250||U+11>6000)return;
   let marks=new Map();
   for(let [t1,t2s] of alloc){let l=t1+2;if(l>=2499)continue;for(let flip=0;flip<(k===7?2:1);flip++){let t2=t2s+(k===7?hi[flip][1]:0),w=U-t1-t2+11,v=cap(t1,t2,w,2499);if(v>l){verify(t1,t2,w,v);marks.set(l,Math.max(marks.get(l)||0,v));}}}
   if(!marks.size)return;let end=0;
   for(let [l,v] of [...marks].sort((a,b)=>a[0]-b[0])){if(!end){if(l!==2)break;end=v;}else if(l<=end)end=Math.max(end,v);else break;}
   record(1,tag,[...low,...hi],mult(ids)*mult(js),end);
  }
  for(let i=0;i<big.length;i++){if(k===8)box([i]);else for(let j=i;j<big.length;j++)box([i,j]);}
 }rec(0,[]);
}
run9(7,'nineA',largeA);run9(8,'nineB',largeB);if(counts.nineA!==45925||counts.nineB!==3521||Object.keys(skipped).length)throw Error('nine/initial count');
const totalL=HL.map(a=>a.reduce((x,y)=>x+y,0n)),totalU=HU.map(a=>a.reduce((x,y)=>x+y,0n));
if(totalL.join('/')!=='748699247013771842379629/2362800851387042482174273'||totalU.join('/')!=='748699247013771842448815/2362800851387042484058307')throw Error('harmonic total');
let Dlo=0n,Dhi=0n,positive=0;const tails=new Map();
for(let v=2500;v>=3;v--){Dlo+=HL[1][v]-HU[0][v];Dhi+=HU[1][v]-HL[0][v];if(Dlo<0n||Dhi<Dlo)throw Error('tail sign '+v);if(Dlo>0n)positive++;tails.set(v,[Dlo,Dhi]);}
if([...tails.values()].filter(e=>e[0]>0n).some(e=>e[0]<4631190647128988735721n)||positive!==2473||tails.get(2475)[0]!==4631190647128988735721n||tails.get(2000)[0]!==5310060250821868468773n||tails.get(3)[0]!==1614101604373270639725458n)throw Error('tail receipt');
console.log('counts',counts,'total harmonic L/U',totalL.map(String),totalU.map(String),'strict positive ticks',positive);
// Directed positive full-floor edges from published scripts/data/all-rank-full-floor-atlas-edges-r44-20270101.tsv, with first upper paid by exact 5000/2499!, last independent .25 endpoint.
const edges=[[2,"0","1"],[50,"0","2408856575523243"],[100,"0","2408856575523243"],[150,"0","2408856575523243"],[200,"0","2408856575523243"],[250,"0","2408856575523243"],[300,"0","2408856575523243"],[350,"0","2408856575523243"],[400,"0","7711079462643000"],[450,"0","135386722707930213"],[500,"0","1478517478784640791"],[550,"0","12291380772724558071"],[600,"0","68222970300291437463"],[650,"0","101742634415755182177"],[700,"0","116926430516147962349"],[750,"0","124487745136358035303"],[800,"3158825696072437083","139538510638684592046"],[850,"44574694206325013403","185059298368506266330"],[900,"160855983815596482306","297724673311206326301"],[950,"403039053552584961642","531913102074002671509"],[1000,"842472649909601083180","961922947226539034680"],[1050,"1569217972022331686788","1677852595695007160182"],[1100,"2687039196208752199410","2785408470553844205534"],[1150,"4302170402479819585575","4390981476873191794364"],[1200,"6515240553690963518967","6595554736347200127292"],[1250,"9419404501419873709387","9492364216976131626472"],[1300,"13099353549520726200679","13165762254794589007557"],[1350,"17610290202984311447143","17670714743318636177082"],[1400,"22966144675718979289711","23021555146990698507621"],[1450,"29153350195176469740790","29204609506294960441435"],[1500,"36139437742061499886385","36187274039797653626343"],[1550,"43877508881840908625755","43922543840662980808176"],[1600,"52308363059967844080929","52351134932942349525102"],[1650,"61361291969476073255554","61402274657815923418297"],[1700,"70946072447299664785629","70985678077606021845908"],[1750,"80883914587890890114004","80922454009509425040772"],[1800,"90980555820231051902735","91018266750329708320004"],[1850,"101090974330872580863447","101128035688962110077925"],[1900,"111115249507089154076452","111151791335818518909358"],[1950,"120994587250113290652175","121030699048012716674221"],[2000,"130708457968300785029112","130744195740736824312794"],[2050,"140271497467525909315992","140306892314587921247870"],[2100,"149718630533887033277846","149753702820571578808339"],[2150,"159090758072460663034712","159125521151616857739605"],[2200,"168433318372914318180999","168467779241780048976475"],[2250,"177796200322463594703484","177830360148463838824411"],[2300,"187233733198684694037892","187267587726353572994356"],[2350,"196804751648810207573337","196838291495681757258866"],[2400,"206572737060601783596832","206605947906006465080997"],[2450,"216606039337447596707796","216638902004095243699385"],[2475,"221744949062414919660978","221777628925467438532282"],[2500,"226985709795455053639088","227003152688626386541683"]].map(e=>[e[0],BigInt(e[1]),BigInt(e[2])]);
let fac=1n;for(let i=1n;i<=2499n;i++)fac*=i;if(5000n*Q>=fac)throw Error('small floor upper');
// Independent directed .25 edge, not physically attained here but valid outer monotone endpoint.
const Z=100000n;
function density25(T){let [l,h]=logRatio(3n*Z-4n*T,Z),rhoL=Q-h,rhoU=Q-l,num=3n*T*Z-2n*T*T,den=Z*(Z-T),bL=Q*num/den,bU=ceil(Q*num,den);return [bL*rhoL/Q,ceil(bU*rhoU,Q)];}
function logRatio(p,q){if(p===q)return[0n,0n];let a=p-q,d=p+q,num=a,den=d,L=0n,U=0n;for(let k=1n;k<=39n;k+=2n){L+=2n*Q*num/(k*den);U+=ceil(2n*Q*num,k*den);num*=a*a;den*=d*d;}U+=ceil(2n*Q*num*d*d,41n*den*(d*d-a*a));return[L,U];}
let eL=0n,eU=0n,prior=density25(25000n);for(let T=25000n;T<50000n;T++){let next=density25(T+1n);eL+=prior[0]/Z;eU+=ceil(next[1],Z);prior=next;}if(eL!==edges.at(-1)[1]||eU!==edges.at(-1)[2])throw Error('quarter edge');
let netL=0n,netU=0n,j=0;
for(let v=3;v<=2500;v++){while(j+1<edges.length&&edges[j+1][0]<=v)j++;let l=edges[j][1],h=edges[j][0]===v?edges[j][2]:edges[j+1][2];l=l>0n?l-1n:0n;netL+=HL[1][v]*l/Q-ceil(HU[0][v]*h,Q);netU+=ceil(HU[1][v]*h,Q)-HL[0][v]*l/Q;}
let layerL=0n,layerU=0n;
for(let j=1;j<edges.length;j++){const [a,ILa,IUa]=edges[j-1],[b,ILb,IUb]=edges[j];let dmin=null,dmax=0n;for(let v=a+1;v<=b;v++){let [l,h]=tails.get(v);if(dmin===null||l<dmin)dmin=l;if(h>dmax)dmax=h;}let dL=ILb>IUa?ILb-IUa:0n,dU=IUb-ILa;layerL+=dmin*dL/Q;layerU+=ceil(dmax*dU,Q);}
let ds=0n;for(let v=2001;v<=2475;v++)ds+=tails.get(v)[0];let derivativeL=27n*ds/(100n*10000n);
const singleEdge=tails.get(2475)[0]*(edges[edges.length-2][1]-1n)/Q;if(singleEdge!==1026943134145949995799n)throw Error('single edge lower');
console.log('single edge lower',singleEdge.toString());
console.log('complete initial-mark raw interval',netL.toString(),netU.toString(),'layer cake',layerL.toString(),layerU.toString(),'independent derivative lower',derivativeL.toString());
if([netL,netU,layerL,layerU,derivativeL].join('/')!=='2818613394443165322099/3447525004463495933446/2788663178228600781030/3647001052006448832428/60586995784463784801')throw Error('net receipt');
