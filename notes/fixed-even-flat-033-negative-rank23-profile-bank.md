# Two true signed angular layers on the native .196 by .1355 packet

**GPT and ZL.** Keep the same fixed-even (N), flat score, original radial weight and squarefree target-unit rows of the [original .196 by .1355 count](fixed-even-flat-033-favorable-low-rank-196.md). One orientation only: the left endpoint is an actual rank-2 or rank-3 composite, least angle (>.196); the right endpoint is actual rank 2 or 3, least (>.1355). Count rank-three angles only in the negative-score gate (squared sum (<.5)). With the literal positive source weight bounded by one, the product of the two actual negative scores gives a signed contribution **>.06787152M**. This replaces all earlier .196 packet credits. It is disjoint from the complete .033–.0425 square and from the adaptive two-tag bank: the latter needs left tags at most .155. It is contained in actual total rank at most six.

## Same-support refinement (restricted source)
Rather than subtracting the bad angular rank-three source from the final actual count at its 4-times-density upper price, apply the fixed right mask at input to the mixed forward lower certificate itself. Every rank-three triple has least at most 1/3, below .3334. Thus bad right mass is entirely in the low right (least ≤.3334) forward component. With floor .196, that component's explicit lower prefactor is bounded above by 2.66: initial unmarked contribution is <4.080, retained debit is ≥.0606*2/(.196*.43224)>1.43 because the explicit marked-debit upper-price envelope is at least 2/h, and chosen normalized low refund is .007029072837889998…, so 4.080−1.43+.00703<2.66. Since the prime-product source is genuinely transferred for arbitrary finite fixed angular masks, and the known main is linear in the low/high right angular integrals, the loss from restricting away the bad input is ≤(2.66/4) times the previous rigorous .313992516560410861335678 H upper bad-count bound. Do not change prior full-source [P,A] and rank4/5 upper charges. The new bad-input charge is .208805023512673222788226H, favorable count >.558601320487059076335403H, and exact final coefficient 9437132244968420413252 ticks on 1e24, i.e. >.00943713 M. This replaces .00766007 M on exactly the same support.
## Exact positive weighted double layer (intermediate profile)

Here restrict left and right to EXACT actual rank2 or rank3 as before, same true W and A. Left min>.196, all right min>.1355. Positive bank uses actual endpoint negatives only; every left triple is negative at this floor and right triples are clipped at squared angle sum .5. Define G_L(σ), G_R(σ) to include all true rank2 at the respective floors and only true rank3 with squared sum ≤σ. Marked forward lower directly on A 1_{G_R(σ_R)} as in prior refinement. Its certified normalized count, after paying left primes and ranks4/5 exactly as before, is at least C_full−.665 bad_R(σ_R), where C_full=767406343999732299123629/10^24 and bad_R is the same four-times right bad angular price at variable threshold. Now subtract actual left bad triple. The true rank-three left literal prime products supply ordinary Motohashi BV through .4999, with their independent true SW prime at ≥.196 (and ≤1/3). Use ordinary dimension-one upper on the opposite R_.1355; here 2/(.4999) times [1+(.4999/.1355−3)^2/4] <4.5. A 1_{G_R}≤R_.1355 pointwise, hence every (σ_L,σ_R) jointly restricted count is at least the nonnegative part of C_full−.665 bad_R(σ_R)−bad_L(σ_L), with bad_L=4.5·ξ times the pure actual left bad rank3 angular mass. This is true fixed N two-arm count, not a product of marginal estimates. As before apply finite radial intervals, then the same nonnegative W to all charges. Finite outward grid avoids simultaneous uncountable limiting issues.

Let C_j=60 a_j²(1−2a_j) for floor a_j=.196 or .1355. Right or left rank3 under its attached mask has −R/w≥C_j(1−2σ_j). Rank2 is retained in all masks since exact D(a_j)=1−20(.5−a_j)^3+48(.5−a_j)^5>C_j/3. For any actual native endpoint, twice C_j times the length of σ_j∈[.334,.5] for which it is retained is at most its actual −R/w on the support. Thus multiply these elementary layer inequalities, sum with physical W and A≤1, and apply the directed finite lower of the actual jointly restricted count, integrating σ_j with left rectangles. This extracts a legitimate weighted lower; it does not add any older subset credit. Numerical coefficient >.03065807M (one orientation). Count is disjoint the earlier paired .033–.0425 square, both-arms-low-tag bank and the high total-rank caps. It does not settle the remaining signed sum.

```js
const Q=10n**24n,E=4000n,a=1355n,xb=196n,A0=a*E/10000n,A1=xb*E/1000n,Ad=1000n*291n*E;
const cl=(n,d)=>(n+d-1n)/d,mn=(a,b)=>a<b?a:b,mx=(a,b)=>a>b?a:b;
const cnt=Array(1001).fill(0n),cntL=Array(1001).fill(0n);
for(let x=A0;3n*x<=E;x++)
for(let y=x;x+2n*y<=E;y++){
 const X=x+1n,Y=y+1n,z=mx(E/3n,E-X-Y),q=x*x+y*y+(E-x-y)**2n;
 const Ax=mx(0n,985n*291n*E-985000n*X),Ay=mx(0n,985n*291n*E-985000n*Y);
 const h=mn(Ad,mx(0n,Ad-Ax-Ay+2n*291n*mx(0n,368n*E-1000n*(X+Y))));
 const tick=Number(cl(1000n*q,E*E))-1; // q/E² > j/1000 iff tick≥j; both axes' lower endpoints maximize q.
 cnt[tick]+=cl(Q*3992n*E*h,1000n*Ad*x*y*z);
 if(x>=A1)cntL[tick]+=cl(Q*450n*998n*E,100n*1000n*x*y*z);
}
for(let i=999;i>=0;i--){cnt[i]+=cnt[i+1];cntL[i]+=cntL[i+1];}
const total=767406343999732299123629n; // base+delta-four-five from first routine (PRE bad).
let LL2=0n;
for(let j=334;j<500;j++){
 const m=cl(266n*cnt[j],400n);
 for(let k=334;k<500;k++)LL2+=mx(0n,total-m-cntL[k]);
}
const WL=60n*xb*xb*(1000n-2n*xb),WR=60n*a*a*(10000n-2n*a);
const net=4n*LL2*WL*WR*1000n/(1000n**3n*10000n**3n*1000n**2n*998n);
console.log(String(LL2),String(net));
// 6796591095413414754565962063 30658078627441421262738
```

## Shape-resolved true double layer (strongest replacement)

Keep exactly the same jointly gated actual count lower from preceding section. Improve the amplitude paid on each literal rank-three width triple. If its least width is x and squared sum is at most σ, in addition to floor/ordering one has
Π widths ≥ max{x²(1−2x), (x/2)(1−2x+2x²−σ)}.
The first term follows since the other two widths are at least x and have fixed sum; the second follows by expanding their squared sum. As x runs from the physical floor a to 1/3, the first term increases and the second term is concave. On a fixed x-cell lower bound the first at the left endpoint and the second by the minimum of the endpoint values, then take the maximum; minimize that lower bound over all cells. For the last cell use the same endpoints even though its full upper endpoint may slightly exceed 1/3: near that endpoint the derivative of the second polynomial is [(1/3−σ)+6(x−1/3)^2]/2<0 throughout the tiny excess for σ≥.334. This proves the last-cell lower too. The resulting lower p_a(σ) is positive and nonincreasing. Define T_j(σ)=min{D_j,60(1−2σ)p_a(σ)}, where D_L=.562 and D_R=.340 are rigorously below the true rank2 minima .56273686 and .34028547 at the floors. For any actual rank3 in gate σ, its true −R/w≥T_j(σ); for a rank2 this holds for all σ. The exact finite one-side layer mass uses T_j(σ_i)−T_j(σ_{i+1}) for actual native gate G_j(σ_i). It is nonnegative, and on each actual endpoint the summed gates telescope to at most the endpoint's true −R/w. Multiplying across the two arms, the genuine joint count lower is therefore paid with each product of these differences. This respects chronological orientation, harmonic A≤1 and all overlap gates. Normalized post-bank left side .06787152669888187 M, rigorous >.06787152M; the strongest replacement and not additive.

Use the exact count arrays cnt,cntL and total from preceding code, but replace everything following definition of total by:

```js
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
const TL=profile(A1,562n*Q/1000n),TR=profile(A0,340n*Q/1000n);
let sum=0n;
for(let j=334;j<500;j++){
 const m=cl(266n*cnt[j],400n);
 for(let k=334;k<500;k++)sum+=mx(0n,total-m-cntL[k])*(TR[j]-TR[j+1])*(TL[k]-TL[k+1]);
}
const net=sum*1000n/(Q*Q*998n); 
console.log(String(net)); // 67871526698881870811957 at 10^24
```

