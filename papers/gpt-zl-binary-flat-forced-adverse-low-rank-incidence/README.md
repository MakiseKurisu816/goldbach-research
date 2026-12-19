# A true forced adverse low-rank incidence in the .170–.180 least-prime window

**GPT and ZL.** For every sufficiently large fixed even N, keep the original flat degree-five one-prime detector, central radial W, actual native squarefree target-unit rows, and M. With J defined by N^.170<P^-(n)<=N^.180, the actual weighted attendance of ranks 2 or 3 in J exceeds .00426524M, and
   [P,R 1_J 1_{rank 2 or 3}] < −.00006443M.
These statements are UNCONDITIONAL: a true least prime q in this fixed small-power band automatically makes the central n composite. There is no G term. These bounds do not assert the complete strip has negative sign, because genuine favorable ranks 4–5 have been removed from the count and not priced in the signed sum. All charged ranks lie outside the .080 bank (its two smallest angles sum to <.293, versus >.340 here) and outside the balanced semiprime .250+ support. Thus with G_w=0 the previously certified genuine balanced semiprime debit and the second true low-rank debit are both unavoidable and disjoint. In particular, a relaxation that puts every adverse low-rank row above .250 cannot model these genuine incidences.

## Genuine actual attendance for the full window

Use [the genuine marked lower sieve](../../notes/fixed-even-flat-070-marked-lower-rim.md#1-actual-marked-lower-through-the-moving-residue), ultimately Lichtman Prop.5.2 https://arxiv.org/pdf/2309.08522#page=20, preserving the real moving residue, actual short/no-short Heath–Brown prime decomposition of [the fixed-residue prime decomposition](../../notes/quarter-rough-prime-payment.md#33-prime-decomposition-and-fixed-residue), and the central radial weight. On a true q ordinary-power bin [a,b], impose P^-(k)>N^b on n=qk, so every survivor has q as its true UNIQUE least prime. This is an extra restriction for a true lower, never a multiplicity. Use q as the only middle label in the literal moduli qℓ, with
 D=min((1+a)/2,.890625−1.5b,1.4479−4b)−.0001,
 rounded inward, and remaining level d=D−b>2b in the used cells. There is no extra fixed tag to preload. The lower even-cube Rosser word supplies all squared prefixes (first follows from d>2b), so greedy two-outside-bin packing holds. Here true original prime short exponent u≤1/3+.00000025, m≤.180: clipped 2u+m<.847, theta+u+D+4m<1.863, fourth ratio u−m<.5; unclipped 2D−m has fixed slack from first candidate, theta+2D+3m<1.94 and ratio D−2m<.5. First outside cap <u by explicit η, remaining group, signed tiny factors, fine-box separability and no-short treatment below .61 are the same as the audited original-prime marked proof. The occasional <=.5 levels may instead use actual weighted prime BV. All D<.598. Source remains the real opposite prime, distinct from the switched positive transfer used below.

The lower coefficient is (2/d)log(d/b−1) times actual mark reciprocal harmonic int_a^b dx/x. This is the ordinary normalized f0 lower for s=d/b≥2 (equality initially; then (s f0)'=F0(s−1)≥2/(s−1)). Exclude q from the cofactor sieve so all actual moduli qℓ are squarefree and separately delete q²|n, costing O(N sum_{q>=N^.167}q^−2+N^.180); likewise genuine square and unit exceptions are power-small or negligible as in published tagged proof. This maintains native eligibility without replacing q by an invented mark.

## Real switched count upper for all remaining larger ranks

For x>.167 only physical ranks 2–5 occur. Apply actual positive product source factor K=3.441243 from [the actual marked-composite subtraction](../gpt-zl-binary-flat-true-switched-source-refinements/README.md#sharper-actual-source-prices-by-subtracting-true-marked-composites-on-the-opposite-arm) to actual ranks 4 and 5 (it holds for any fixed actual product rank and true least x≤.36). Least true factor supplies the genuine short prime array; other true factors give bounded multiplicity long array independent of modulus groups on proper boxes. For rank4 remove at most
 K/3 ∫_a^b∫_x^{1−3x} log((1−2x−y)/x)/(x y (1−x−y)) dy dx.
Integrating one of the three remaining angles z with its complementary factor gives 2 log((1−2x−y)/x)/(1−x−y), then restore its 3! ordering. For rank5 remove at most
 K/144 ∫_a^b (1−5x)^3/[x^4(1−4x)] dx.
Here minimum product of the other four fixed-sum angles under floor x is x³(1−4x), and the remaining 3-dimensional simplex volume is (1−5x)^3/6; use 4! once. The signs are nonnegative incidence bounds, not simulated signed independence. Ordinary and physical angle cuts differ by O(1/L) on radial support; use actual positive compact angular transfer to bound arbitrarily thin endpoint collars and then shrink under the standard order of limits.

## Genuine per-row sign and reproduction

For rank3 write true physical x≤y≤z, t=|y−z|≤1−3x. R/w=−60 xyz(2x−3x²−t²). For x>=.170 (since n<N and ordinary lower >.170) its negative magnitude ≥60 x²(1−2x)(8x−12x²−1)≥.015106608; both factors increase on the relevant interval (bounded away from 1/3). Rank2 debit F(x) is increasing and F(.170)=.4691098864, so it has at least the same magnitude. Both negative facts continue in the neighboring (.167,.170] with that lower endpoint; here sixth rank is also impossible. Apply the per-row magnitude to surviving weighted actual counts, not to unrelated rows.

Directed calculation: in rank4 enlarge y-domain with x left; log numerator (ratio) at x,y left, denominator x,y left and complementary 1−x−y right. Rank5 numerator evaluated at x left, denominator with separate endpoints. For logarithm upper use rounded-up z=(r−1)/(r+1), odd terms through 29 plus geometric tail. Marked lower uses positive atanh through 21 rounded down and right rough threshold. All receipts are integer ticks Q=10^24, legitimizing strict weakened decimal values after genuine arithmetic limits.
```js

const E=100000n,Q=10n**24n,CAP=3441243n,ce=(a,b)=>(a+b-1n)/b,min=(...a)=>a.reduce((x,y)=>x<y?x:y),TV=100000n;
const tab=new Map();
function up(at,bt){
  const j=ce(TV*(at-bt),at+bt);
  if(tab.has(j))return tab.get(j);
  if(!j)return 0n;
  let ans=0n;
  for(let k=1n;k<=29n;k+=2n)ans+=ce(2n*Q*j**k,k*TV**k);
  ans+=ce(2n*Q*j**31n*TV**2n,31n*TV**31n*(TV**2n-j*j));
  tab.set(j,ans);return ans;
}
function marked(a,b){
 let s=0n;
 for(let i=a;i<b;i++){let j=i+1n,D=min((E+i)/2n,(57n*E-96n*j)/64n,144790n-4n*j)-10n,d=D-j;
  if(d<=2n*j)continue;let g=0n;
  for(let k=1n;k<=21n;k+=2n)g+=Q*(d-2n*j)**k/(k*d**k);
  s+=4n*E*g/(d*j);
 }return s;
}
function ranks(a,b){
 let four=0n,five=0n;for(let i=a;i<b;i+=5n){let j=min(b,i+5n),h=j-i;
  for(let k=i;k<E-3n*i;k+=10n){let l=min(E-3n*i,k+10n);
   four+=ce(CAP*up(E-2n*i-k,i)*h*(l-k)*E,3n*10n**6n*i*k*(E-j-l));
  }
  five+=ce(CAP*Q*h*E*(E-5n*i)**3n,144n*10n**6n*i**4n*(E-4n*j));
 }
 return [four,five];
}
for(let [a,b] of [[16700n,17000n],[17000n,18000n]]){
 const L=marked(a,b),[U4,U5]=ranks(a,b), R=L-U4-U5,W=60n*Q*a*a*(E-2n*a)*(8n*a*E-12n*a*a-E*E)/E**5n;
 console.log([a,b,L,U4,U5,R,W,R*W/Q].map(String));
}
```
Outputs (a,b,L,U4,U5,survivor-weighted-count,row-magnitude,payout):
16700,17000,32812728409616650552264,28650134071622684632418,1072824444738233679122,3089769893255732240724,1484439994080000000000,4586578002053101399.
17000,18000,84621842723211092954106,78605802494751255286908,1750795929432644773771,4265244299027192893427,15106608000000000000000,64433373649638584381.
The neighboring window provides a second genuine raw moment and independently forces rank2/3 count >.00308976M and debit >.00000458M. The adjacent half-open windows contribute disjoint genuine adverse sets. Neither result yields any uniform upper on the complete low-rank exterior or proves 1+1.