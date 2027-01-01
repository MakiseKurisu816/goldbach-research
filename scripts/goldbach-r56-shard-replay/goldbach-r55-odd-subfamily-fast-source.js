'use strict';
const Q=10n**24n,ceil=(a,b)=>(a+b-1n)/b,cache=new Map();
function logB(i,j){const key=i+","+j;let r=cache.get(key);if(r)return r;let p=BigInt(j),q=BigInt(i),a=p-q,d=p+q,num=a,den=d,L=0n,U=0n;for(let k=1n;k<=39n;k+=2n){L+=2n*Q*num/(k*den);U+=ceil(2n*Q*num,k*den);num*=a*a;den*=d*d;}U+=ceil(2n*Q*num*d*d,41n*den*(d*d-a*a));r=[L,U];cache.set(key,r);return r;}

const maskMap=new Map(),LIM=1499,BASE=1000,END=1112;const counts={},skipped={},hcounts={};
function record(par,tag,bins,mult,v,knownU){
 counts[tag]=(counts[tag]||0)+1;if(!v){skipped[tag]=(skipped[tag]||0)+1;return;} 
 if(v>=(knownU?2499:2475))return;let U=knownU??fullUnion(bins),vol=0;
 for(let i=0;i<U.length;i++){let g=i===0?2:U[i-1][1],a=Math.max(g,BASE),b=Math.min(END,U[i][0]);if(b<=a)continue;let later=0;for(let j=i;j<U.length;j++)later+=U[j][1]-Math.max(U[j][0],BASE);if(later>0)vol+=(b-a)*later;}
 if(!vol)return;
 hcounts[tag]=(hcounts[tag]||0)+1;
 let lo=Q,hi=Q;for(let [a,b] of bins){let [l,h]=logB(a,b);lo=lo*l/Q;hi=ceil(hi*h,Q);}
 lo/=BigInt(mult);hi=ceil(hi,BigInt(mult));let mask=0n;for(let [l,v] of U){let a=Math.max(l,BASE),b=Math.min(v,BASE+LIM);if(b>a)mask|=((1n<<BigInt(b-a))-1n)<<BigInt(a-BASE);}
 let bank=maskMap.get(mask)??[0n,0n,0n,0n];bank[2*par]+=lo;bank[2*par+1]+=hi;maskMap.set(mask,bank);
}
let prevBins=null,prevUnion=null;const SOS={},FT=new Map();function ftable(T){let z=FT.get(T);if(!z){z=new Int32Array(T+1);for(let x=0;x<=T;x++)z[x]=Math.min(Math.floor((9998-2*T+x)/2),Math.floor((32*(19998-2*T-3*x)-70000)/32),Math.floor((319968-39*T-34*x)/23));if(FT.size<1000)FT.set(T,z);}return z;}
function fullUnionCap(bins,capMax){
 let n=bins.length,all=(1<<n)-1,ss=sumsByK[n],T=11;
 for(let b of bins)T+=b[1];let table=ftable(T);
 for(let q=1;q<=all;q++){let b=q&-q;ss[q]=ss[q^b]+bins[31-Math.clz32(b)][1];}
 let buf=SOS[n];if(!buf)buf=SOS[n]=Array.from({length:4},()=>new Int32Array(all+1));let [best,wit,proper,pw]=buf;best[0]=-100000;proper[0]=-100000;wit[0]=0;pw[0]=0;
 for(let m=1;m<=all;m++){let p=-100000,w=0;for(let t=m;t;t&=t-1){let b=t&-t,s=m^b;if(best[s]>p){p=best[s];w=wit[s];}}proper[m]=p;pw[m]=w;let x=ss[m],f=table[x];if(f>p){best[m]=f;wit[m]=m;}else{best[m]=p;wit[m]=w;}}
 let marks=[];
 for(let a=0;a<all;a++){let t1=ss[a],l=t1+2;if(l>=capMax)continue;let rem=all^a,b=pw[rem],v=Math.min(capMax,t1+proper[rem]);if(v<=l)continue;if(!b||b===rem)throw Error('SOS witness');verify(t1,ss[b],T-t1-ss[b],v);marks.push([l,v]);}
 marks.sort((x,y)=>x[0]-y[0]);let U=[];for(let [l,v] of marks){if(U.length&&l<=U.at(-1)[1])U.at(-1)[1]=Math.max(U.at(-1)[1],v);else U.push([l,v]);}return U;
}
function fullUnion(bins){if(bins===prevBins)return prevUnion;prevUnion=fullUnionCap(bins,2475);prevBins=bins;return prevUnion;}
function cap(t1,t2,w,max=2475){return Math.min(max,Math.floor((9998-t2-2*w)/2),Math.floor((32*(19998-t1-5*t2-2*w)-70000)/32),Math.floor((16*(19998-t1)-73*t2-39*w)/23));}
function verify(t1,t2,w,v){const l=t1+2;if(v<=l||l-t1<2||10000-2*v-t2-2*w<2||32*(20000-v-t1-5*t2-2*w)-70000<64||16*(20000-t1)-23*v-73*t2-39*w<32)throw Error('margin');}
const sumsByK={};for(let k of [2,3,4,5,6,7,9])sumsByK[k]=new Int32Array(1<<k);
function initial(bins){let n=bins.length,all=(1<<n)-1,ss=sumsByK[n],T=11;for(let b of bins)T+=b[1];let table=ftable(T),v0=0;for(let q=1;q<all;q++){let b=q&-q;ss[q]=ss[q^b]+bins[31-Math.clz32(b)][1];let z=Math.min(2475,table[ss[q]]);if(z>v0)v0=z;}if(v0<=2)return 0;if(v0>=2475)return 2475;let U=fullUnion(bins);return U.length&&U[0][0]===2?U[0][1]:0;}
function mult(ids){let c=1,d=1;for(let j=1;j<ids.length;j++){if(ids[j]===ids[j-1])c*=++d;else d=1;}return c;}
const old3patterns=[[[990,1000],[1890,1900],[2990,3000]],[[100,110],[1690,1700],[3890,3900]],[[90,100],[1790,1800],[3890,3900]]],ov=(a,H,I)=>a<=I[1]&&a+H>=I[0];
let excl=0;
if(TAG==='three'){
for(let a=20;a<2463;a+=10)for(let b=a+10;b<4000;b+=10){
 let t1=a+10,t2=b+10,w0=21,vv=a+13;
 let cl=Math.max(b+10,10*Math.ceil((5241-a-b)/10)),cu=Math.min(4890,Math.floor((9998-t2-2*w0-2*vv)/2),Math.floor((32*(19998-t1-5*t2-2*w0-vv)-70000)/64),Math.floor((16*(19998-t1)-73*t2-39*w0-23*vv)/39));
 for(let c=cl;c<=cu;c+=10){
 if(a+b+c<5241||cap(t1,t2,c+w0)<=a+12)throw Error('range implication');
 if(old3patterns.some(P=>ov(a,10,P[0])&&ov(b,10,P[1])&&ov(c,10,P[2]))){excl++;continue;}
 let bins=[[a,a+10],[b,b+10],[c,c+10]],v=initial(bins);record(1,'three',bins,1,v);
}}
if(counts.three!==882889||excl!==81)throw Error('three counts');}

const allBins=[[20,30],[30,40],[40,50]];for(let i=50;i<4500;i+=50)allBins.push([i,i+50]);const n=allBins.length,lo=allBins.map(x=>x[0]),up=allBins.map(x=>x[1]);
if(TAG==='five'){
function lb(A,x){let l=0,r=A.length;while(l<r){let m=(l+r)>>1;if(A[m]<x)l=m+1;else r=m;}return l;}
function ub(A,x){let l=0,r=A.length;while(l<r){let m=(l+r)>>1;if(A[m]<=x)l=m+1;else r=m;}return l;}
for(let i=0;i<n;i++)for(let j=i;j<n;j++)for(let k=j;k<n;k++)for(let l=k;l<n;l++){
 let E0=lo[i]+lo[j]+lo[k]+lo[l],U0=up[i]+up[j]+up[k]+up[l],ml=Math.max(l,lb(lo,5250-E0)),mu=ub(up,5989-U0);
 for(let m=ml;m<mu;m++){
 let E=E0+lo[m],U=U0+up[m];if(E<5250||U+11>6000)throw Error('five range implication');
 let ids=[i,j,k,l,m],bins=ids.map(x=>allBins[x]),v=initial(bins);if(v)record(1,'five',bins,mult(ids),v);
}}
if(counts.five!==695531)throw Error('five count '+counts.five);}

const small=allBins.filter(x=>x[1]<=500),largeA=[],largeB=[];for(let i=500;i<4500;i+=100)largeA.push([i,i+100]);for(let i=500;i<4500;i+=50)largeB.push([i,i+50]);
function run7(k,tag,big){
 function rec(start,ids){
  if(ids.length<k){for(let i=start;i<small.length;i++)rec(i,[...ids,i]);return;}
  let low=ids.map(x=>small[x]),el=low.reduce((a,b)=>a+b[0],0),eu=low.reduce((a,b)=>a+b[1],0);
  function box(js){let hi=js.map(x=>big[x]),E=el+hi.reduce((a,b)=>a+b[0],0),U=eu+hi.reduce((a,b)=>a+b[1],0);if(E<5250||U+11>6000)return;let bins=[...low,...hi],v=initial(bins);if(v)record(1,tag,bins,mult(ids)*mult(js),v);}
  for(let i=0;i<big.length;i++){if(k===6)box([i]);else for(let j=i;j<big.length;j++)box([i,j]);}
 }rec(0,[]);
}
if(TAG==='sevenA'){run7(5,'sevenA',largeA);if(counts.sevenA!==184495)throw Error('sevenA count');}if(TAG==='sevenB'){run7(6,'sevenB',largeB);if(counts.sevenB!==40070)throw Error('sevenB count');}
function even(k,H){
 const tag='even'+k,patterns=[[[1930,1940],[4000,4010]],[[1948,1949],[4021,4022]],[[1850,1860],[3890,3900]]];let excl=0,init=0;
 function rec(xs,E){
  if(xs.length<k){for(let x=xs.length?xs.at(-1)+H:H;x<4500;x+=H){if(E+x+(k-xs.length)*H+11>6000)break;rec([...xs,x],E+x);}return;}
  if(E<5250||E+k*H+11>6000)return;init++;let bins=xs.map(x=>[x,x+H]),v=initial(bins);if(!v)return;
  if(k===2&&patterns.some(P=>ov(xs[0],H,P[0])&&ov(xs[1],H,P[1]))){excl++;return;}
  record(0,tag,bins,1,v);
 }rec([],0);let exp={2:[439,5,209],4:[86829,0,64173],6:[1540,0,1316]}[k];if([init,excl,counts[tag]].join('/')!==exp.join('/'))throw Error('even count');
}

const small9=[[20,30],[30,40],[40,50],[50,100],[100,200],[200,300],[300,400],[400,500]];
function alloc9(ids){let hi=ids.reduce((a,b)=>a+small9[b][1],0),base=hi+1,pairs=new Set([0]);for(let id of ids){let w=small9[id][1],next=new Set();for(let val of pairs){next.add(val);next.add(val+w*base);next.add(val+w);}pairs=next;}return [...pairs].map(v=>[Math.floor(v/base),v%base]);}
function run9(k,tag,big){
 function rec(start,ids){
  if(ids.length<k){for(let i=start;i<small9.length;i++)rec(i,[...ids,i]);return;}
  let low=ids.map(x=>small9[x]),el=low.reduce((a,b)=>a+b[0],0),eu=low.reduce((a,b)=>a+b[1],0),alloc=alloc9(ids);
  function box(js){let hi=js.map(x=>big[x]),E=el+hi.reduce((a,b)=>a+b[0],0),U=eu+hi.reduce((a,b)=>a+b[1],0);if(E<5250||U+11>6000)return;
   let marks=new Map();
   for(let [t1,t2s] of alloc){let l=t1+2;if(l>=2499)continue;for(let flip=0;flip<(k===7?2:1);flip++){let t2=t2s+(k===7?hi[flip][1]:0),w=U-t1-t2+11,v=cap(t1,t2,w,2499);if(v>l){verify(t1,t2,w,v);marks.set(l,Math.max(marks.get(l)||0,v));}}}
   if(!marks.size)return;
   let un=fullUnionCap([...low,...hi],2499),end=un.length&&un[0][0]===2?un[0][1]:0;
   record(1,tag,[...low,...hi],mult(ids)*mult(js),end,un);
  }
  for(let i=0;i<big.length;i++){if(k===8)box([i]);else for(let j=i;j<big.length;j++)box([i,j]);}
 }rec(0,[]);
}
if(TAG==='nineA'){run9(7,'nineA',largeA);if(counts.nineA!==45925)throw Error('nineA count');}if(TAG==='nineB'){run9(8,'nineB',largeB);if(counts.nineB!==3521)throw Error('nineB count');}if(Object.keys(skipped).length||Object.keys(counts).length!==1||!counts[TAG])throw Error('odd subfamily counts');
return {counts,skipped,hcounts,masks:[...maskMap].map(([mask,w])=>[mask.toString(16),...w.map(String)])};
