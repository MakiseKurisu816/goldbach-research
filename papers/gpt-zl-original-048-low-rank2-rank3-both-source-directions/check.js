"use strict";
const E=1000000n,T=10n**25n,J=20000n,jn=Number(J),rho=48000n,a=157330n,D0=499990n;
const cut1=250100n,cut2=499800n,step=1000n;
const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ce=(a,b)=>-fl(-a,b);
const min=(...v)=>v.reduce((a,b)=>a<b?a:b),max=(...v)=>v.reduce((a,b)=>a>b?a:b);
// Exact outward upper Buchstab/Dickman grids, same recurrences as the public cubic director.
const Ru=[],Su=[0n],Bu=[],Ou=[];
const pad=ce(T,4n*J**3n);
for(let i=0;i<=15*jn;i++){const j=BigInt(i);
 Ru[i]=i<=jn?T:ce(Su[i]-Su[i-jn],j);
 Su[i+1]=Su[i]+Ru[i];
 Bu[i]=i<=2*jn?T:Bu[i-1]+ce(Bu[i-jn-1],2n*(j-J-1n))+ce(Bu[i-jn],2n*(j-J))+pad;
 if(i>=jn)Ou[i]=ce(J*Bu[i],j);
}
const opt=h=>ce(2n*E*T,h);
function wzsCost(h,x){
 const z=min(x,2n*h/5n);
 if(z<=0n)throw Error("positive actual sieve cutoff");
 if(h<=3n*z)return opt(h);
 const i=min(15n*J,fl(h*J,z)),k=Number(i);
 if(i<=3n*J)throw Error("right branch");
 return ce(E*(Ou[k]+ce(J*Ru[k-jn],i)),z);
}
function v(l,h){return min((E+l)/2n,(32n*E-34n*h)/39n,(57n*E-96n*h)/64n)-51n;}
function priceOld(x,X,y,Y){
 const s=X+Y;
 let p=opt(D0-s),level=D0;
 for(const [L,H,B] of [[x,X,X+2n*Y],[y,Y,Y+2n*X],[x+y,s,0n]]){
  const d=v(L,H);
  if(d>D0 && 2n*Y<d && Y+2n*X<d && B<d){const q=wzsCost(d-s,x);if(q<p){p=q;level=d;}}
 }
 return [p,level];
}
const grids=(lo,hi,cuts)=>{const A=[];for(let x=lo;x<hi;){let X=min(hi,x+step);for(let c of cuts)if(x<c&&c<X)X=c;A.push([x,X]);x=X;}return A;};
const G=grids(rho,375000n,[a,166667n]),W=grids(rho,500000n,[a,cut1,cut2]);
const Z=[];
let rightSame=0,rightBoxes=0,rightStrict=0;
for(let i=0;i<G.length;i++){
 const [x,X]=G[i]; if(x>=166667n)break;
 for(let j=i;j<G.length;j++){
  const [y,Y]=G[j],z=E-x-y;
  if(x+y>=375000n)break;
  const K=2n*(x*x+y*y+z*z)-E*E;
  if(K<=0n)continue;
  const s=X+Y, p0=opt(D0-s),[prev,lev]=priceOld(x,X,y,Y);
  const m=ce(T*60n*z*K*(X-x)*(Y-y),E**5n*(i===j?2n:1n));
  if(prev<p0)rightStrict++;
  rightBoxes++;if(i===j)rightSame++;
  const mrev=ce(T*60n*K*(X-x)*(Y-y),E**4n*(i===j?2n:1n));
  Z.push([x,X,y,Y,s,m,p0,prev,lev,mrev]);
 }
}
const F2=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
let ord=0n,prev=0n,ronly=0n,updated=0n,n=0,nr=0,nBetter=0,nStrict=0,nNative=0;
let wholeSwapOld=0n,wholeSwapNew=0n,swapWin=0,rakhRemain=0,ordReverse=0n;const swapBins=Array(4).fill(0n);
const wins=Array(4).fill(0n),groups=Array(4).fill(0n),prevg=Array(4).fill(0n);
const theta=x=>E/2n+min((2n*x-E/2n)/9n,E/2n-x);
for(const [w,V] of W){
 const m=ce(T*F2(V)*(V-w),E**4n*w*(E-w));
 const d= w>=cut1&&V<=cut2 ? min(theta(w),theta(V))-150n : D0;
 let j= d>D0 ? Math.min(3,Number((w-250000n)/62500n)):0;
 let revOrd=0n,rev=0n;
 if(V<=490000n){revOrd=opt(D0-V);rev=revOrd;const dv=v(w,V);if(dv>D0&&2n*V<dv)rev=min(rev,wzsCost(dv-V,w));}
 for(const [x,X,y,Y,s,q,p,old,lev,mrev] of Z){
  if(w>=a&&x>=a)continue;
  const h= d>D0 && s+100n<=w?opt(d-s):p;
  const New=min(old,h);
  n++;if(h<p)nr++;if(New<old)nBetter++;if(New===h&&New<old&&lev>D0)nStrict++;if(w>=a)nNative++;
  const L=m*q, t=T*T;
  const a0=ce(L*p,t),a1=ce(L*old,t),a2=ce(L*min(p,h),t),a3=ce(L*New,t);
  ord+=a0;prev+=a1;ronly+=a2;updated+=a3;
  const b0=revOrd?ce(m*mrev*revOrd*(E-w),E*t):a0;
  const b1=rev?ce(m*mrev*rev*(E-w),E*t):a1;
  const d0=min(a1,b1),d1=min(a3,b1);
  ordReverse+=min(a0,b0);wholeSwapOld+=d0;wholeSwapNew+=d1;
  if(d1<a3)swapWin++;if(d1<d0)rakhRemain++;swapBins[j]+=a3-d1;
  wins[j]+=a1-a3;groups[j]+=a3;prevg[j]+=a1;
 }
}
const out=[rightBoxes,rightSame,rightStrict,n,nNative,nr,nBetter,nStrict,ord,prev,ronly,updated,prev-updated,2n*updated,2n*(prev-updated),...wins,...prevg,...groups].map(String);
if(out.join(",")!=="15892,120,9328,7177128,5429008,3414674,1772286,304747,15541980011819553223323155,14304158453169438707802047,14808105995179859559360290,13888679679442046260263248,415478773727392447538799,27777359358884092520526496,830957547454784895077598,28680323638842796814395,95412362101614330174272,163855469701511659795409,127530618285423660754723,7553496831042795075631346,2266389297660087242111299,2283042808633504594568230,2201229515833051795491172,7524816507403952278816951,2170976935558472911937027,2119187338931992934772821,2073698897547628134736449")throw Error("true rank2 by rank3 adverse receipt");
console.log(JSON.stringify(out));

const rev=[ordReverse,wholeSwapOld,wholeSwapNew,2n*wholeSwapNew,2n*(wholeSwapOld-wholeSwapNew),2n*(updated-wholeSwapNew),swapWin,rakhRemain,...swapBins].map(String);
if(rev.join(",")!=="14729736971436803651975940,13370401615898538532813187,12954927158680350647672690,25909854317360701295345380,830948914436375770280994,1867505041523391225181116,3249065,1771117,932397464411936935534011,1355056334827719564294,14930957492253,0")throw Error("two source-orientation adverse receipt");
console.log(JSON.stringify(rev));