"use strict";
// Exact integer-millionth certificate for the whole secondary-marker chamber.
const assert=(v,m)=>{if(!v)throw Error(m)};
const L=1000000, X=[57100,63500,86100,88100,115400,158800], rows=[[140000,153710,1,"312211"],[153710,175455,0,"312123"],[175455,197895,1,"112121"],[197895,211235,1,"211121"],[211235,231395,0,"112123"],[231395,250975,0,"313221"],[250975,276445,0,"332121"],[276445,288375,0,"222311"],[288375,311275,0,"113221"],[311275,339945,0,"312121"],[339945,354470,0,"312211"],[354470,362920,0,"311112"],[362920,376475,0,"222111"],[376475,397895,0,"112121"],[397895,400020,0,"211121"]];
let oldBest=-1e9;
for(let m=0;m<3**X.length;m++){
  let n=m,q=[0,0,0];for(const x of X){q[n%3]+=x;n=Math.floor(n/3)}
  const [u,v,w]=q,h=200000;
  // Scale every primary margin by 32, exactly.
  const z=Math.min(32*(h-u),32*(L-2*h-v-2*w),64*L-7*L-32*(h+u+5*v+2*w),64*L-2*(23*h+16*u+73*v+39*w));
  oldBest=Math.max(oldBest,z);
}
assert(oldBest===-48000,"old primary chamber fails all assignments");
let minima=[1e10,1e10,1e10,1e10],prev=140000;
for(const [lo,hi,mode,part] of rows){
 assert(lo===prev&&lo<hi,"complete disjoint interval chain");prev=hi;
 const q=[0,0,0];for(let i=0;i<X.length;i++)q[Number(part[i])-1]+=X[i];
 // 10 microticks cover six actual label widths and fixed log-fine collars.
 const u=q[0]+10,v=q[1]+10,w=q[2]+10;
 const h0=lo+(mode?199980:0), h1=hi+(mode?200020:0);
 const z=[32*(h0-u),32*(L-2*h1-v-2*w),64*L-7*L-32*(h1+u+5*v+2*w),64*L-2*(23*h1+16*u+73*v+39*w)];
 z.forEach((s,i)=>minima[i]=Math.min(minima[i],s));
 // Put full e and f into real Q3 with extra budget 100 microticks.
 // Primary epsilon = 5 microticks. The fourth wall carries 39/16 times Q3.
 assert(z[0]>32*5 && z[1]>32*(200+40) && z[2]>32*(200+75) && z[3]>2*39*100+32*75,"strict actual primary reserves");
 console.log(lo,hi,mode,part,q.join(","),z.join(","));
}
assert(prev===400020,"upper endpoint covers entire s");
assert(X.reduce((a,b)=>a+b,0)===569000&&X.slice(0,-1).reduce((a,b)=>a+b,0)===410200,"actual right labels");
const k=X.slice(0,-1).map(BigInt),B=1000000n;
function c(t){let y=B-2n*t;return 5n*y**3n*B**2n-3n*y**5n}
let F=0n;
for(let m=0;m<1<<k.length;m++){let s=0n,r=0;for(let i=0;i<k.length;i++)if(m>>i&1){s+=k[i];r++}F+=(r%2?1n:-1n)*c(s)}
assert(F===36563451161666688000000000000n,"true J6 score");
console.log("old best primary margin times32:",oldBest,"minima times32:",minima.join(","),"true J6 numerator/2e30:",F.toString());
