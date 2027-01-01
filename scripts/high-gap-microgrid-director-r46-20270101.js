'use strict';
// GPT and ZL. Complete actual initial-contiguous marks, true parity harmonic tails and monotone full-floor edge net.
const Q=10n**24n,ceil=(a,b)=>(a+b-1n)/b,cache=new Map();
function logB(i,j){const key=i+","+j;let r=cache.get(key);if(r)return r;let p=BigInt(j),q=BigInt(i),a=p-q,d=p+q,num=a,den=d,L=0n,U=0n;for(let k=1n;k<=39n;k+=2n){L+=2n*Q*num/(k*den);U+=ceil(2n*Q*num,k*den);num*=a*a;den*=d*d;}U+=ceil(2n*Q*num*d*d,41n*den*(d*d-a*a));r=[L,U];cache.set(key,r);return r;}

const maskMap=new Map(),LIM=99;const counts={},skipped={},hcounts={},sumL=[0n,0n],sumU=[0n,0n],examples=[],weightedLo=[0n,0n],weightedHi=[0n,0n],T=10n**12n,S=10000n,tcache=new Map(),byTag={};
function tariff(a,x){const key=a*10000+x;let old=tcache.get(key);if(old!==undefined)return old;const A=BigInt(a),X=BigInt(x),num=3n*S**3n-24n*A*A*S+16n*A**3n;let z=S-3n*A-X;if(z<0n)z=0n;const l=6n*T-ceil(T*num*z,4n*A*A*X*(S-2n*A-X));if(l<=0n)throw Error('high tariff sign');tcache.set(key,l);return l;}
function record(par,tag,bins,mult,v,knownU){
 counts[tag]=(counts[tag]||0)+1;if(!v){skipped[tag]=(skipped[tag]||0)+1;return;}
 if(v>=(knownU?2499:2475))return;let U=knownU??fullUnion(bins),vol=0n,tar=0n,tarHi=0n;for(let i=1;i<U.length;i++){
   let a=U[i-1][1],b=U[i][0];if(b<=2400)continue;a=Math.max(a,2400);
   let later=0;for(let j=i;j<U.length;j++)later+=U[j][1]-U[j][0];
   if(b>a){vol+=BigInt(b-a)*BigInt(later);for(let aa=a;aa<b;aa++)for(let j=i;j<U.length;j++){let w=BigInt(U[j][1]-U[j][0]);tar+=tariff(aa,U[j][0])*w;let z=S-3n*BigInt(aa+1)-BigInt(U[j][1]);if(z<0n)z=0n;tarHi+=(6n*T-T*644864n*256n*z/(6000000n*S))*w;}}
 }
 if(!vol)return;
 hcounts[tag]=(hcounts[tag]||0)+1;
 if(examples.length<10)examples.push({tag,bins,U,vol:String(vol)});
 let lo=Q,hi=Q;for(let [a,b] of bins){let [l,h]=logB(a,b);lo=lo*l/Q;hi=ceil(hi*h,Q);}
 lo/=BigInt(mult);hi=ceil(hi,BigInt(mult));let mask=0n;for(let [l,v] of U)for(let j=Math.max(l,2400);j<v;j++)mask|=1n<<BigInt(j-2400);let bank=maskMap.get(mask)??[0n,0n,0n,0n];bank[2*par]+=lo;bank[2*par+1]+=hi;maskMap.set(mask,bank);
 sumL[par]+=lo*vol;sumU[par]+=hi*vol;weightedLo[par]+=lo*tar;weightedHi[par]+=hi*tarHi;let z=byTag[tag]??=[0n,0n];z[0]+=lo*tar;z[1]+=hi*tarHi;
}
function fullUnion(bins){
 let n=bins.length,all=(1<<n)-1,ss=sumsByK[n];for(let q=1;q<=all;q++){let b=q&-q;ss[q]=ss[q^b]+bins[31-Math.clz32(b)][1];}
 let marks=[];
 for(let a=0;a<all;a++){let t1=ss[a],l=t1+2;if(l>=2475)continue;let rem=all^a,best=0;
   for(let b=(rem-1)&rem;b;b=(b-1)&rem){let c=rem^b;if(!c)continue;let t2=ss[b],w=ss[c]+11,v=cap(t1,t2,w);if(v>l&&v>best){verify(t1,t2,w,v);best=v;}}
   if(best>l)marks.push([l,best]);
 }
 marks.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let U=[];
 for(let [l,v] of marks){if(U.length&&l<=U.at(-1)[1])U.at(-1)[1]=Math.max(U.at(-1)[1],v);else U.push([l,v]);}
 return U;
}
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
   if(!marks.size)return;let end=0,un=[];for(let [l,v] of [...marks].sort((a,b)=>a[0]-b[0])){if(un.length&&l<=un.at(-1)[1])un.at(-1)[1]=Math.max(un.at(-1)[1],v);else un.push([l,v]);}
   for(let [l,v] of [...marks].sort((a,b)=>a[0]-b[0])){if(!end){if(l!==2)break;end=v;}else if(l<=end)end=Math.max(end,v);else break;}
   record(1,tag,[...low,...hi],mult(ids)*mult(js),end,un);
  }
  for(let i=0;i<big.length;i++){if(k===8)box([i]);else for(let j=i;j<big.length;j++)box([i,j]);}
 }rec(0,[]);
}
run9(7,'nineA',largeA);run9(8,'nineB',largeB);if(counts.nineA!==45925||counts.nineB!==3521||Object.keys(skipped).length)throw Error('nine/initial count');
const A=Array.from({length:4},()=>new Map()),B=Array.from({length:4},()=>new Map());
const inc=(m,key,x)=>m.set(key,(m.get(key)||0n)+x);
for(const [mask,w] of maskMap){
 let yes=[],no=[];for(let j=0;j<LIM;j++)if(mask&(1n<<BigInt(j)))yes.push(j);else no.push(j);
 for(let a of no)for(let i=0;i<yes.length;i++){let x=yes[i];if(x<=a)continue;let key=a*LIM+x;
   for(let p=0;p<4;p++)inc(A[p],key,w[p]);
   for(let j=i+1;j<yes.length;j++){let key=(a*LIM+x)*LIM+yes[j];for(let p=0;p<4;p++)inc(B[p],key,w[p]);}
 }
}
const phi=t=>{let x=BigInt(t);return 3n*S*x*x-2n*x*x*x;};
let R3L=sumL.map(x=>x*6n/(S*S)),R3U=sumU.map(x=>ceil(x*6n,S*S)),R4L=[0n,0n],R4U=[0n,0n],cells=0,hit=0;
for(let a=2400;a<LIM+2400;a++)for(let b=a;b<=Math.floor((10000-a-1)/3);b++)for(let c=b;c<=Math.floor((10000-a-b-1)/2);c++)for(let m=1;m<=3;m++){
 let e=10000-a-b-c-m;if(e<c)continue;cells++;
 let cand=[...new Set([b,c,e].filter(x=>x>a&&x<2400+LIM))];if(!cand.length)continue;
 if(cand.length>2)throw Error('too many legal candidates');
 let lo=[0n,0n],hi=[0n,0n],a0=a-2400;
 for(let x of cand){let k=a0*LIM+x-2400;for(let p=0;p<2;p++){lo[p]+=A[2*p].get(k)||0n;hi[p]+=A[2*p+1].get(k)||0n;}}
 if(cand.length===2){let k=(a0*LIM+cand[0]-2400)*LIM+cand[1]-2400;for(let p=0;p<2;p++){lo[p]-=B[2*p+1].get(k)||0n;hi[p]-=B[2*p].get(k)||0n;}}
 for(let p=0;p<2;p++){if(lo[p]<0n)lo[p]=0n;if(hi[p]<lo[p])throw Error('incidence');}
 if(!hi[0]&&!hi[1])continue;hit++;
 let xs=[a,b,c,e],numL=0n,numU=0n,pL=1n,pU=1n,F=1n,run=1;
 for(let i=0;i<4;i++){let x=xs[i];numL-=phi(x+1);numU-=phi(x);pL*=BigInt(x);pU*=BigInt(x+1);if(i&&xs[i]===xs[i-1])F*=BigInt(++run);else run=1;}
 for(let x of xs.slice(1)){let k=a+x,l=Math.min(k,10000-k-2),v=k<=5000&&k+2>=5000?5000:Math.max(Math.min(k,10000-k),Math.min(k+2,10000-k-2));if(l>v)throw Error('pair bounds');numL+=phi(l);numU+=phi(v);}
 if(numL<=0n||numU<numL)throw Error('rank4 source sign');
 let vol=BigInt(m===2?4:1),dnL=6n*S*S*F*pU,dnU=6n*S*S*F*pL;
 for(let p=0;p<2;p++){R4L[p]+=lo[p]*numL*vol/dnL;R4U[p]+=ceil(hi[p]*numU*vol,dnU);}
}
let L=R3L.map((x,p)=>x-R4U[p]),U=R3U.map((x,p)=>x-R4L[p]);
const exCounts={three:882889,five:695531,sevenA:184495,sevenB:40070,even2:209,even4:64173,even6:1316,nineA:45925,nineB:3521},exHigh={three:31440,five:76377,sevenA:5856,even4:5440,even6:498};
if(JSON.stringify(counts)!==JSON.stringify(exCounts)||JSON.stringify(hcounts)!==JSON.stringify(exHigh)||maskMap.size!==115||A[0].size!==2456||B[0].size!==56216||cells!==1363494||hit!==861072)throw Error('full microgrid structural receipt');
if(R3L.join('/')!=='962979416454697665/3087219308632314215'||R3U.join('/')!=='962979416454697666/3087219308632314221'||R4L.join('/')!=='416244625639175103/1329467270773675183'||R4U.join('/')!=='417584739604813047/1333747130013061825'||[L[0]-U[1],U[0]-L[1]].join('/')!=='-1212357361008754420/-1206737387803729827')throw Error('full microgrid exact receipt');
console.log({counts,hcounts,masks:maskMap.size,incidenceSingles:A[0].size,incidencePairs:B[0].size,cells,hit,R3L:R3L.map(String),R3U:R3U.map(String),R4L:R4L.map(String),R4U:R4U.map(String),L:L.map(String),U:U.map(String),net:[String(L[0]-U[1]),String(U[0]-L[1])]});
