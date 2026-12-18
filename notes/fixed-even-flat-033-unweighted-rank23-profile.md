# Unweighted actual right rank-2/3 source in the native .183 profile

**GPT and ZL.** On the same fixed even target and native reflected support, the true signed positive bank from actual rank-2/3 pairs with left least exponent above .183 and right least above .1355 is now **>.22925406M** in one orientation, retaining the literal negative-score angular gates. This replaces the [.11385828M bank](fixed-even-flat-033-negative-rank23-profile-183.md); it is not added to it or its mirror. It is disjoint from the complete .033–.0425 square and the adaptive coupled tag bank (whose left tags are at most .155).

## Removing right downweight on the same true ranks (direct proof)

Keep b=.183, exact A of the prior preprint for calibration only, and let A'=1 on all genuine right rank2 and rank3 at floor .1355. Ignore other right ranks. Then A'−A≥0 and supported at right least≤.3334 (right rank2 weight was already 1 above .3334). For each fixed angular box of this positive genuine prime-product difference, reuse EXACT low-right marked lower certificate in [the literal marked lower certificate](fixed-even-composite-pairs-rough-21925.md), with b=.183 rather than .2192. A safe pre-angular lower prefactor is 2.575: the unmarked f price 2 log(.5555/.1354−1)/.5555 >4.07; the subtracted marked upper has adverse h>.4083 and h/x<3.2 across x∈[.1354,.183] (with .00005 mesh and slack), so upper debit ≤ (2.02/.4083) log(.183/.1354)<(2.02/.4083)*.302<1.495. The existing low-right nested refund is nonnegative and need not be added to this auxiliary part. A'/A difference is genuinely measured on each right product box. In particular, exact matched [R_b,A'] lower increases by at least ξ·2.575·Δ, Δ the angular mass of A'−A. The old A calibration low prefactor is ≤2.884 and the extra chosen difference prefactor is exactly 2.575, so after right angular masking arbitrary σ_R the amount foregone is conservatively ≤ 2.884 times the total *unweighted* bad angular mass (times ξ), outside inputs only. No real signed fluctuation assumed.

Replace [P,A] upper by [P,R_.1355]≤ ξ F≤.998·4.215428344 H, the existing total unmarked reverse upper in [the gross unmarked term in §2](fixed-even-signed-mark-and-continuous-gap.md) (drop all unary/pair/clip refinements; F is the gross price). This increases the previously paid prime cap by .658938738312 H. The rank4 and rank5 caps apply unchanged (they used only opposite roughness .1355 throughout), as does genuine bad-left triple upper. This is independent of whether G=0. Apply the same exact shape-amplitude per-rectangle finite joint layer to the expanded actual sector; still ranks2–3 × ranks2–3, left least>.183, right minimum>.1355 and true squared sum below .5 on its rank3 part. It replaces all previous .183/.196 credits and cannot be added either to them or to its potentially intersecting reflected orientation. Disjoint existing both-arms two-small-tag bank, selected square and all high rank caps.

The replay below includes both difference masses and the complete finite two-arm layer. For the marked debit range, the original .00005 lattice gives residual h≥.408415 and h/x≤3.19195 before reserve adjustments, so the stated weaker .4083 and 3.2 are safe. The old calibration and the difference lower are applied on the same *masked* measured source, without requiring the two actual ranks to be independent.


For each whole sorted right rank-three rectangle the auxiliary positive difference uses an upper of the old source weight and an upper of the product denominator. The rank-two difference uses its decreasing deficit and the increasing denominator on x≤.291; the right endpoint is directed in both. The *upper* excluded right angular mass omits every old A factor. The finite score profile and physical radial weights are unchanged; same layer and no double counting.

```js
const Q=10n**24n,E=4000n,a=1355n,xb=183n,A0=a*E/10000n,A1=xb*E/1000n,Ad=1000n*291n*E;
const cl=(n,d)=>(n+d-1n)/d,mn=(a,b)=>a<b?a:b,mx=(a,b)=>a>b?a:b;
const cnt=Array(1001).fill(0n),cntL=Array(1001).fill(0n);
let D2=0n,D3=0n;
for(let x=A0;1000n*(x+1n)<=291n*E;x++){
 const X=x+1n;
 D2+=Q*985n*(291n*E-1000n*X)/(291000n*X*(E-X));
}
for(let x=A0;3n*x<=E;x++)
for(let y=x;x+2n*y<=E;y++){
 const X=x+1n,Y=y+1n,z=mx(E/3n,E-X-Y),q=x*x+y*y+(E-x-y)**2n;
 const Ax=mx(0n,985n*291n*E-985000n*X),Ay=mx(0n,985n*291n*E-985000n*Y);
 const h=mn(Ad,mx(0n,Ad-Ax-Ay+2n*291n*mx(0n,368n*E-1000n*(X+Y))));
 const tick=Number(cl(1000n*q,E*E))-1;
 cnt[tick]+=cl(Q*3992n*E,1000n*x*y*z);
 if(x>=A1)cntL[tick]+=cl(Q*450n*998n*E,100n*1000n*x*y*z);
 if(X<=y&&X+2n*Y<=E)D3+=Q*E*(Ad-h)/(Ad*X*Y*(E-x-y));
}
for(let i=999;i>=0;i--){cnt[i]+=cnt[i+1];cntL[i]+=cntL[i+1];}
const dP=(4215428344n*998n-3548058749n*1000n)*(Q/10n**12n);
const gain=998n*2575n*(D2+D3)/10n**6n;
const total=1208293525207406393264431n+gain-dP;
function profile(lo,D){
 const ts=[];
 for(let j=334;j<=500;j++){
  const s=BigInt(j);let p=null;
  const g=x=>x*(1000n*(E*E-2n*x*E+2n*x*x)-s*E*E);
  for(let x=lo;3n*x<=E;x++){
   const f=2000n*x*x*(E-2n*x);
   const t=mx(f,mn(g(x),g(x+1n)));
   if(p===null||t<p)p=t;
  }
  ts[j]=mn(D,Q*60n*(1000n-2n*s)*p/(2000000n*E**3n));
 }
 return ts;
}
const TL=profile(A1,516n*Q/1000n),TR=profile(A0,340n*Q/1000n);
let sum=0n;
for(let j=334;j<500;j++){
 const m=cl(2884n*cnt[j],4000n);
 for(let k=334;k<500;k++)sum+=mx(0n,total-m-cntL[k])*(TR[j]-TR[j+1])*(TL[k]-TL[k+1]);
}
const net=sum*1000n/(Q*Q*998n); 
console.log(String(net)); // 67871526698881870811957 at 10^24

console.log([D2,D3,dP,gain,total].map(String));```

The exact signed receipt is 229254063284657932559512 at scale 10^24. With the already audited high-rank prices unchanged, replacing the earlier bank improves the sufficient lower on the native unselected rank-at-most-12 remainder to **−.14686724M**. This signed lower remains open.
