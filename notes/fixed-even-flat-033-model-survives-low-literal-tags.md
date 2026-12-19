# A high–high angular model surviving all low literal tags through .200

**GPT and ZL.**

This is a model, not an arithmetic target or a counterexample. It strengthens the [published flat-moment model](fixed-even-flat-033-native-moment-model-limitation.md) to survive the [prime-marked witness](fixed-even-flat-033-prime-marked-model-witness.md), without asserting that the new model is achievable at fixed even targets.

Keep the native angular source μ, unit prime atom P, and original A=rank-2 angular state with least width>.200. Its mass m_A>1.3862831113 and mean R=−d with d>.86762 from the pinned native model (d≤1). Replace B by the union of all rank-3 states with least width in (.200,.290) and all rank-4 states with least width>.200. In either new B rank all factors are >.200. For the rank-three part, R3=-1+Σ_i F(x_i) with F(t)=C(t)-C(1-t) decreasing, where C(t)=20(.5-t)_+^3−48(.5-t)_+^5. On sorted x≤y≤z, use the boxes described in the replay below to bound the literal angular mass below and its entire negative mass above. With x_i≥.200 the sum of squares is at most .6²+2(.2)²=.44, by convexity on the shifted simplex. Thus this rank-3 part lies entirely in the exact nonpositive rank-3 sign gate of the published enlarged rank-2/3 profile (also |R3|≤1 by its known true cap).

For rank four, the shifted labelled simplex volume is (1/5)^3/6 and reciprocal product at least 256 via AM–GM, giving angular mass at least 256/(5^3*6*24)=.014222222... after dividing by 4!; R4≥0 pointwise. Therefore m_B>.3811876863 and its mean r_B>−.516461. Consequently α=(1−d)/(1+r_B)≥0, β=1−α=(d+r_B)/(1+r_B)>1/1.377 and k=α/β=(1−d)/(d+r_B)<.377. No inequality β≥d is used. Define v=ν_A−αν_B−βν_P and Π=μ⊗μ−β^{-2}v⊗v. Nonnegative: the AA loss β^{-2}<(1.377)^2<m_A^2; BB loss k²<m_B² and BP/PB loss k<m_B. PP mass exactly erased. AB/AP and transposes only increase. Marginals, all tests [f,S_t] and [f,Q_t] for t≤.200 preserved by ∫v=0, ∫S v=d+α r_B−β=0, and all active states passing those floors. Moreover every literal mark-count or literal tag word requiring at least one factor of width ≤.200 vanishes on A,B,P. Thus for arbitrary other-end f all such mixed tests exactly equal their μ⊗μ quantities on this model: both low-band witnesses, including [.14,.2] and [.1355,.155] rough-mark moments, cannot exclude the new model. The independent proposed δ7 shape is not claimed preserved. Actual fixed-N arithmetic BV claims are not assumed by this model.

All affected composites are genuinely shaped rank 2,3,4, least>.200; consequently all changed R-R products lie in HH and total rank ≤8. PP removal changes the entire precisely defined HH score by exactly −β^{-2}(∫R v)^2=−1. Public dyadic baseline HH upper .66680298719491794, so model HH≤−.33319701280508206 vs the current sufficient threshold +.43778838M; complete mixed is EXACTLY unchanged.

Existing profiles: low-least/reflected reserve requiring one low (.110,.1355] unaffected; complete signed low band requiring (.033,.055] unaffected; adaptive requiring both true second widths≤.155 unaffected; original square and all high-rank cells unaffected. All A/B3 paired subregions lie in the enlarged bank (both least>.200 and true rank3 lies in its nonpositive sign gate). Write r_{B,j}=∫1_rankj R dν_B, so r_B=r_{B,3}+r_{B,4} and r_{B,4}≥0. The exact total score loss from the enlarged bank is (d/β+k r_{B,3})²=(1−k r_{B,4})²≤1, since d/β+k r_{B,3}≥d−k>.490 using |R3|≤1. This preserves >.99565928. D2/P rises by d/β≤1.377; the directed upper for native D2 angular baseline is 1.620849110252949792720553 (using pinned original model's E=100000, outward ceil Q*D(i+1)*E/(E^5*i*(E-i)) for i=3300..49999, Q=10^24, with D original polynomial evaluated in ticks). Thus the result is <2.998 under the 4.6298 price.

Directed receipt (Q=10^{24}):
```js
const Q=10n**24n,E=8000n,F=E**5n,T=E/2n,ce=(a,b)=>(a+b-1n)/b;
function C(x){const t=T-x;return t<=0n?0n:20n*t**3n*E**2n-48n*t**5n;}
const W=Array.from({length:Number(E)+1},(_,i)=>C(BigInt(i))-C(E-BigInt(i)));
const w=i=>W[Number(i)];let ML=0n,P=0n,ctL=0,ctU=0;
for(let x=E/5n;x<29n*E/100n;x++)for(let y=x;y<=(E-x)/2n;y++){
 const z=E-x-y;
 if(y>=x+1n&&y+1n<=z-2n){ML+=Q*E/((x+1n)*(y+1n)*z);ctL++}
 const DL=F-w(x+1n)-w(y+1n)-w(z);
 if(DL>0n){P+=ce(DL*Q*E,F*x*y*(z-2n));ctU++}
}
const B4=Q*256n/(5n**3n*6n*24n),B=ML+B4;
console.log([ML,B4,B,P,ctL,ctU].map(String))
```
Outputs 366965464140236262312796, 14222222222222222222222, 381187686362458484535018, 196868482848120001982199, 762480, 764280. The lower sum uses only full sorted cells: x'∈[x,x+1]/E, y'∈[y,y+1]/E, z'∈[z−2,z]/E, with y≥x+1 and y+1≤z−2. The upper negative sum covers every possibly intersecting sorted cell, namely y≥x and 2y≤E−x. Factorials cancel by using sorted chamber. Since F decreases, lower signed endpoint uses x+1,y+1,z. These formulas prove the analytic claims above with no real-number rounding in construction.
