# The complete composite-by-composite component in the dual-rough rank-three witness

**GPT and ZL.** Use the identical fixed even \(N\), literal \(q,r\) prime tags of angles \((.081,.103]\) and \((.105,.136]\), \(d=qr\), \(p=N-ds\), central nonnegative \(W\), and
\[
A_0=\mathfrak S(N)N\left(\int W\right)\log(103/81)\log(136/105)
\]
as in the [dual-rough short reserve](../gpt-zl-binary-flat-rank3-dual-rough-short-reserve/README.md). Both arms are actually squarefree, target units and \(N^{.080}\)-rough, and \((s,d)=1\). Retain the same cutoffs \(\kappa=.250,\ \zeta=.095\) and exact \(T_N=\sum W L_pL_s\). In the notation \(T_{cc}\) for the full physical part with both arms composite, we prove
\[
[T_{cc}]_-<.00990237A_0,\qquad T_{cc}>.07165360A_0
\]
for every sufficiently large fixed even \(N\). The brackets with a minus subscript sum **only** the magnitudes of negative row scores.

Two positive physical populations, disjoint by the number of actual prime factors of \(p\), contribute \(>.08155597A_0\) in total. Upon defining \(T_{\mathrm{rem}}\) by deleting both populations in full from \(T_N\), the earlier short reserve yields \(A_N>.94428962A_0+T_{\mathrm{rem}}\). This is a sufficient target for the remaining term, not a bound on it. No odd witness or Goldbach proof follows here.

Write \(B_p=[S_p,\Lambda(s)]\), \(B_s=[\Lambda(p),S_s]\), and \(A_N=[\Lambda(p),\Lambda(s)]\) with the same literal gates and radial weight. On prime arms \(S=0\); on composite squarefree arms \(L=-S\). The exact partition is
\[
T_{cc}=[S_p,S_s],\qquad T_{pc}+T_{cp}=-B_s-B_p,\qquad T_{pp}=A_N.
\]
Consequently, the lower bound on \(T_{cc}\) is **not** an independent credit over the short-short term. Applying this identity to the entire long sum alone recovers the original inclusion–exclusion identity.

## 1. Positive packet: true semiprimes on the \(p\)-arm

### Full physical rows and exact signs
For each original q,r and original central s,p row, select those with p=a beta an actual semiprime: true smaller prime a with N^.080<a<=N^.250 and true giant prime beta. Radially beta~N/a >N^.75 times a fixed central constant, so beta>N^.250 and a is unique, beta distinct. Retain only s having at least one actual prime factor g in N^.080<g<=N^.095. This criterion depends only on the actual integer arms and original q,r, NOT which opened double-long labels e,f divide them. The central s~N/d grows at least N^.761 times a fixed constant, so it cannot equal g, hence composite; p always composite. The exact short S_p on these rows is log(a), independent of any further labels, since a is the only nonunit divisor <=N^.250. Because 2*.080>.095, the exact S_s is SUM of log(g) over ALL actual small primes g in that narrow band dividing s. Möbius Mangoldt identity then gives L_p=−log(a), L_s=−sum_g log(g). Thus the whole double-long product on each selected physical row is positive and equals log(a) sum_g log(g). It is legitimate to sum over distinct marked g as additive log weights of this exact full-row product; it is NOT a claim that g is unique and NOT selecting the long label f=g or e=beta. Every physical row once in partition T_N=T_Gc+T_complement. If no mark g, the row is not in Gc.

### True prime-product source with actual opposite free k rough
For an actual marked g set s=g k. Count true p=a beta, a and beta prime in their actual scale ranges, p=N−d g k, weighting log(a) log(g) W((N−p)/N). The source for distribution is the GENUINE prime PRODUCT a beta: alpha(a) is the actual short prime with its angular/radial bin and Siegel–Walfisz (keep its log weight or normalize by L), beta array is true prime at complementary scale; no Heath–Brown decomposition or prime approximation in this source. The genuine residue in each reduced modulus is a beta≡N mod q r g lambda where lambda sifts the actual free integer k to N^.080. q,r,g are modulus labels, not source slots. Variations of a beta radial weight are restored on independent fixed fine boxes; standard local primary source formula has beta-prime density 1/log(N/a) on central intervals. Do not conflate this source with the original prime source in the dual theorem's s-short cross.

Actual q,r,g each unit to N, mutually distinct (q=g excluded by (s,d)=1, r and g already disjoint bands). Exclude q,r,g from the k sieve primes even if small enough to lie there, so its word remains squarefree and independent of prescribed tags; here true q,r,g all exceed the rough floor N^.080 already, but the same correction safely applies with approximate boundaries. Remove all k sharing any of q,r,g by actual integer bound: for each fixed q,r,g and h in {q,r,g}, such a row has p=N mod d g h and count O(N/(d g h)+1). A given n=p has at most two ordered genuine semiprime decompositions and only one a in our range; summing fixed-power h>=N^.080 yields O(N^.920 polylog N+N^.334). Remove k with squares of prime ell>N^.080 by the same integer bound N/(d g ell²)+1 summed only ell<=sqrt(N/(d g)); total O(N^.920 polylog N+N^.667+o(1)). These remain power-small with log weights. Omitted Euler corrections if any tag lies in the sieve base are O(1/q+1/r+1/g); same for coefficient-prime contacts. If (p,N)=1, then (s,N)=1 because (d,N)=1; if one of the true prime source labels equals a prime dividing modulus, reduced residue excludes the row. Restoring the principal source unrestricted to the real p≡N unit progression loses at most O(N^.920+o(1)) before division by phi for each modulus since every shared source prime exceeds N^.080; harmonic aggregation stays polylog. All native gates in the final physical packet hold.

### Genuine Rosser lower factorization and walls
At every fixed q,r,g angular cell choose maximum allowable D among four actual middle choices: r alone, pair q*r, pair q*g, or pair r*g. For middle angular interval [m_l,m_h], D=min((1+m_l)/2,.890625−1.5 m_h)−.0001 with inward rational floors. The middle label is that exact actual prime or exact product of the two indicated modulus primes, independent of source a,beta. Two tags in same coarse angle bin remain literal distinguishable positions; actual distinct log-fine boxes recover allocated prime groups, with at most bounded permutations when source roles/signs coincide. Other prescribed modulus tags all prepack together in the larger of the two outside caps. If middle is r alone, outside combined capacity D−m>.4318 and ordinary q+g <=.198, less than half. If middle is a pair, it has m<=.239, D>.5319, so outside total >.2929, a single outside cap >=.1464 comfortably fits the remaining one tag (<=.136). Set q1=t−eta, q3=D−m−q1 with true short source a exponent t=.080–.250; always unclipped D−m>.2929>t. True Proposition 5.2 walls 2D−m+2eta<1, theta+2D+3m+eta<2, fourth dominated by t+q3−m=D−2m+eta<.5 (theta=7/32), and first q1<t explicit. All supports chosen with fixed slack, p central. There is no dependence on a fixed residue and no claim for arbitrary well-factorable weights.

Use actual free residual sieve level E_free=D−(q_hi+r_hi+g_hi) with strict margin, sifting cutoff N^.080. The r-alone alternative already ensures E_free>.218>2*.080. Thus lower Rosser even-cube word has a valid first squared test, remaining squared tests from its retained cubes. Since prescribed loads are prepacked and actual total <=cell high sum, unoccupied outside caps total >=E_free. Genuine lower word greedily fits because remaining total at each actual prefix >=2 next letter (full check in the [three-box support proof](../gpt-zl-binary-flat-rank3-dual-rough-short-reserve/README.md#appendix-exact-three-box-support-check)). Product-middle arrays and preloads are fixed by angular bins and log-fine grouping, genuine source α=a and β independent of modulus bins. Boundary errors use freezing all but one actual medium prime, reciprocal narrow-window bounds, and raw true integer congruence count N/modulus+1; ν error/averaging exactly as the audited switched proof. Small labels are separated with signed upper/lower small sieve masks as in the marked proof, and their auxiliary exponent stays inside strict wall reserves. This proves genuine lower on rough FREE k, not on k prime, which is exactly what full-row positivity requires.

### Exact main factor and certificate
Normalized f0(s)=(F_lower/e^gamma)(s)=omega(s)−rho(s−1)/s. All weight factors are positive after the genuine sieve and any dropped defects. True prime beta PNT produces 1/((1−x)L) on each box of x=log a/L; true a-varying log(a) prime harmonic gives L dx, so the source a factor is exactly int_.080^.250 dx/(1−x)=log(92/75), no log factor for beta was inserted. The tag g harmonic log(g) gives L dw for w=log g/L, cancels the L in V_N(N^.080), leaving dw/.080. q,r provide their exact fixed harmonics dx_q/x_q dx_r/x_r normalized by log(103/81)log(136/105) in A0. Actual residue Euler factors are p unit and excluded roots under true marked k sieve: V_N=(1+o(1)) e^-gamma S(N)/(.080 L). All these are serial principal terms of the true arithmetic transfer. Explicit coefficient:
  log(92/75) * normalized integral over q,r,g angular bands of
  f0((D−angle q−angle r−angle g)/.080) * (d angle g)/.080.
Use 0.001 cells, lower harmonic logs and upper whole tag normalization. Exact directed ticks .099662600564814949595634 for normalized q,r,g integral, .204300463512729867437217 for log(92/75), product .020361115490275747687755 >.02036111. Positive witnessed packet may be booked in the same decomposition and only with T_complement defined by actually excluding these full rows. No sign on T_complement.

```js
const E=10000n,K=8000n,KN=Number(K),Q=10n**24n,N=8*KN,RL=Array(N).fill(Q),RU=RL.slice(),VL=RL.slice(),VU=RL.slice(),ce=(a,b)=>(a+b-1n)/b,min=(...z)=>z.reduce((a,b)=>a<b?a:b),max=(a,b)=>a>b?a:b;
for(let i=KN+1;i<N;i++){const j=BigInt(i);RL[i]=max(0n,RL[i-1]-ce(RU[i-KN-1],j-1n));RU[i]=RU[i-1]-RL[i-KN]/j;if(i>2*KN){const d=j-K;VL[i]=VL[i-1]+VL[i-KN-1]/d;VU[i]=VU[i-1]+ce(VU[i-KN],d-1n);}}
function logTicks(a,b){let x=b-a,y=b+a,lo=0n,hi=0n;for(let i=1n;i<=15n;i+=2n){lo+=2n*Q*x**i/(i*y**i);hi+=ce(2n*Q*x**i,i*y**i);}return [lo,hi+ce(2n*Q*x**17n*y*y,17n*y**17n*(y*y-x*x))];}
const d0=(l,h)=>min((E+l)/2n,(57n*E-96n*h)/64n)-1n;
let total=0n,Ga=logTicks(81n,103n)[1]*logTicks(105n,136n)[1],ain=logTicks(75n,92n)[0];
for(let q=82n;q<=103n;q++)for(let r=106n;r<=136n;r++){
 let w=logTicks(q-1n,q)[0]*logTicks(r-1n,r)[0];
 for(let f=81n;f<=95n;f++){
  let D=max(d0(10n*(r-1n),10n*r),max(d0(10n*(q+r-2n),10n*(q+r)),max(d0(10n*(q+f-2n),10n*(q+f)),d0(10n*(r+f-2n),10n*(r+f)))));
  let i=(D-10n*(q+r+f))*10n;
  let num=max(0n,VL[Number(i)]-RU[Number(i-K)]);
  total+=K*num*w/(80n*i*Ga);
 }
}
console.log([total,ain,total*ain/Q].map(String));
```

## 2. Positive packet: ranks three through seven with no short prime pair

### Actual support and pointwise exact first powers

Keep p,s literally squarefree target-unit .080-rough and original (s,d)=1. Choose p with at least three true prime factors, with true least factor <=N^.250, but product of two true least factors >N^.250. Choose s with at least one actual prime g in (N^.080,N^.095], retaining all its genuine short g labels in this interval. These conditions define support by physical p and s, not by a double-long divisor label. Write ordered p-factor angles x_1<…<x_j by ordinary logs on N. Then no composite e divisor of p is at most N^.250, so exact S_p=L Σ_{i:x_i<=.250} x_i positive; and since s rough>.080 has no composite divisor at most N^.095, S_s=Σ_{short g|s}log g positive. Both p,s composite (central s cannot equal its short g), hence actual L_p=−S_p, L_s=−S_s and the true complete row product is S_pS_s. Each real g contributes log g once inside that row's product, not a uniqueness claim. If x_1+x_2>.250 then x_2>.125 and Σ x_i>.250+(j−2).125=.125j, so physical j≤7. Thus only real ranks 3…7 enter this positive support. No subset is counted with both p rank categories.

### Actual prime-product source and switched rough free k lower

Mark any actual true g in the above band, and write s=g k, d=qr. Count true p=a_1…a_j on the displayed angular region by its shortest true PRIME source a_1 (angle u≤.250, actual SW), and long coefficient product of its remaining literal genuine primes in sorted angular boxes. The box-separated long coefficients have bounded ordered decompositions; terminal actual prime supplies ordinary PNT density 1/(x_j L). This is a direct product-source transfer, NOT Heath–Brown on p, and never substitutes a rough prime for a genuine original factor. The exact reduced progression is p≡N mod q r g λ, with genuine λ sifting the FREE k to N^.080. Hold actual r in the middle angular box m, prepack genuine q and g in the larger of the two outside caps, as in the already peer-audited full-row rank2 packet. Their combined exponents ≤.198, while D−m>.4318 implies the larger cap≥.2159. Choose D=min((1+m_l)/2,.890625−1.5m_h,1.4479−4m_h)−.0001, inward; the short u≤.25 branch is always unclipped since D−m>.4318. With q1=u−η and q3=D−m−q1 the actual Proposition 5.2 walls 2D−m+2η and θ+2D+3m+η are inward, last dominated by D−2m+η<.5, θ=7/32. The same actual separated small-mask sign correction and fine-log-box group assignment apply to these genuine prime product sources (short a_1 SW automatically); the actual e angle u is independent of prescribed modulus labels. Free d_s=D−(q_hi+r_hi+g_hi)>.217>2*.080, so the exact lower even-prefix Rosser word fits after preload by the same squared-prefix tests. No theorem with implied constant for a fixed residue, and no independent prime probability inference.

All native units are preserved. q,r,g are distinct, true and >N^.080 (q=g would give (s,d)>1), and are disjoint from λ's small prime words; original source primes meeting a prescribed modulus prime are excluded by actual reduced residue. In the principal real source unrestricted count source primes dividing n's modulus can cost at most O(N^.920+o(1)) before its reciprocal, by freezing one of the literal primes >.080; residues restored through true reciprocal denominator with log weights. Square or shared-tag k exceptions are power-small: n divisible by an actual ell² with ell>N^.080 costs O(N^.920+N^.500) raw integers, each with fixed divisor multiplicity N^o(1), and (s,d)>1 corresponds to the same marked squares (q or r squared in n). s composite is certain since central s~N/d and each g≤N^.095. Likewise native target unit p implies s unit since d unit; eliminating target divisor tags costs only lower-order harmonic. On the actual arithmetic progression positive weights and W are carried by finite angular boxes and the ordinary terminal prime main in each source. Finite angular inequalities and coincident endpoints use the same fixed-source box refinement; equality conventions of powers change no limiting term.

Normalized local product for the true marked k sieve is (1+o(1))e^−γ 𝔖(N)/(.080 L); min p short log score factor is LΣ short x_i. Source terminal PNT and reciprocals of all other p factors therefore give the normalized p-angle factor
    
    I_p = Σ_{j=3}^7 ∫_{ordered actual region} [Σ_{i:x_i≤.250} x_i]/[x_1⋯x_j] dx_1⋯dx_{j−1}.
    
No j! divisor here because physical p-factor order is imposed. The true g log weight cancels its reciprocal, giving d angle g/.080; q,r harmonics normalize relative to A0. Since the D caps involve only r and are valid across the entire short p role u≤.250, the actual marked lower per box is the product of the two deterministic **harmonic principal factors** just described, not product of estimates for independent actual events. Our verified moving lower H for the q,r,g part is 93354574324979656817329/10^24 (same .095 g cutoff and free .080 sieve as above, same analytic mark/cap now justified for the genuine p source instead of an HB source). It uses only r middle, not other improved pair choices used in the rank2 packet.

### Exact positive angular lower

The grid evaluates a subset of this positive support; omitted angular rows have no adverse sign. E=2000, step h=5. Physical x_1…x_{j−1} in sorted distinct cells and x_j terminal. Require first two lower edges to sum at least .250, first upper edge≤.250, and lower residual terminal ≥upper edge of preceding cell. The entire cell is then genuinely inside the selected region (bounds have measure-zero equalities). The numerator includes only definitely short factors (upper edges≤.250), taking their lower widths; for terminal short use its upper width to decide eligibility and lower residual to price positive log weight. Reciprocals use all upper widths including the true log terminal (not artificially dropped). The recursion prunes only when even the minimum possible remaining sorted distinct boxes violate the terminal-order constraint. All operations round downward exact rational. Code:

```js
const E=2000n,h=5n,Q=10n**24n, m=160n, c=500n, H=93354574324979656817329n;
let all=0n;
for(let r=3;r<=7;r++){const M=r-1,hh=h**BigInt(M);let val=0n,n=0;
 function rec(j,start,sum,product,S){
  const r0=BigInt(M-j+1);
  for(let x=start;sum+(r0+1n)*x+h*(r0*(r0-1n)/2n+r0-1n+BigInt(M)+1n)<=E;x+=h){
    const t=sum+x,P=product*(x+h),G=S+(x+h<=c?x:0n);
    if(j<M){rec(j+1,j===1?(x+h>c-x?x+h:c-x):x+h,t,P,G);continue;}
    const betaH=E-t,betaL=betaH-BigInt(M)*h,weight=G+(betaH<=c?betaL:0n);
    val+=Q*hh*weight/(P*betaH);n++;
  }
 }
 for(let x=m;x+h<=c;x+=h)rec(2,x+h>c-x?x+h:c-x,x,x+h,x);
 all+=val;console.log([r,n,String(val)]);
}
console.log(String(all),String(H*all/Q));
```

Angular rank ticks 392718798095722984541886, 226005556729020798302518, 35996843385198956474845, 788575773260801750019, 281540307278837962. Sum 655510055523510819907230, true final packet ticks 61194862199141132461169. That is a positive actual subpopulation of the full signed long, not control of all other rows.

The independent directed arithmetic for \(H\) is below. Read the output at \(190\), corresponding to \(\zeta=.095\).

```js
const Q=10n**24n,E=20000n,h=10n,D=1600n,ce=(a,b)=>(a+b-1n)/b,min=(...v)=>v.reduce((a,b)=>a<b?a:b);
function logt(a,b,hi){const p=a-b,q=a+b;let t=0n;for(let j=1n;j<=15n;j+=2n)t+=hi?ce(2n*Q*p**j,j*q**j):2n*Q*p**j/(j*q**j);return !hi?t:t+ce(2n*Q*p**17n*q*q,17n*q**17n*(q*q-p*p));}
const den=logt(103n,81n,true)*logt(136n,105n,true), memo=new Map();
function flo(j){if(j<=2n*D)return 0n;if(memo.has(j))return memo.get(j);const n=j-2n*D;let z=0n;for(let k=1n;k<=13n;k+=2n)z+=4n*D*Q*n**k/(k*j**(k+1n));memo.set(j,z);return z;}
let B=Array(301).fill(0n);
for(let x=1630n;x<=2060n;x+=h){let X=logt(x,x-h,false);for(let y=2110n;y<=2720n;y+=h){const d=min((E+y-h)/2n,(57n*E-96n*y)/64n,28958n-4n*y)-2n,g=X*logt(y,y-h,false);for(let v=1610n;v<=3000n;v+=h){let s=d-x-y-v;B[Number(v/h)]+=flo(s)*g*h/(D*den);}}}
let c=0n;for(let i=161;i<=300;i++){c+=B[i];if([180,190,210,220,240,270,300].includes(i))console.log(i,String(c));}
```


## 3. Negative upper via actual prime-pair wedge cancellation

### Full-row identity and algebraic opened wedge

On composite p,s, exact Λ=0 gives L_p L_s = S_p S_s. On actual s rough>.08, its short S_s=Σ_{g|s,.080<log_N g≤.095}log g is nonnegative and its actual g marks need NOT be unique; they are summed additively with the exact log weight. If there is such g, central s is composite. On p, let x_i be the actual log_N prime angles ≤.250; call each such actual prime a short vertex. Allowed edges have x_i+x_j≤.250 and allowed triangles have actual sum x_i+x_j+x_k≤.250. All shorter nonunit divisors have 1,2 or 3 factors since 4*.080>.250. With d_i the edge degree and t_i the number of allowed triangles through i, the exact short score is
    
    S_p/L=Σ_i x_i(1−d_i+t_i).
    
For every vertex, (d_i−1−t_i)_+ ≤ binom(d_i,2)−t_i: for degree 0 or 1 both are zero, and otherwise t_i≤binom(d_i,2), d_i−1≤binom(d_i,2). Therefore actual negative-part score is at most the total over marked oriented center x, two distinct **unordered** neighbors y,z, weighted by x, satisfying
   x+y≤.250,  x+z≤.250,  x+y+z>.250.
The last condition removes the exactly canceled allowed triangles on the same row; for the later positive upper we MAY omit it (and do). No caps from independent prime products replace this cancellation. Actual wedge angles all exceed .080, center x≤.170, their sum≤.500−x≤.420; p must have at least one additional prime factor (thus p rank≥4), and remaining sum T at least .580 in the limiting normalized angular simplex. In particular no genuine prime p row is present. There is at least one actual shortest prime factor of the FULL p, possibly not involved in this wedge and not necessarily the center, with .080≤shortest≤.170. That real shortest prime supplies the short SW prime array when transferring each finite shape cell, independent of which present factors were marked center and neighbors.

### Actual arithmetic upper; why harmonic formula is not an independence premise

Fix the true q,r tag boxes, the actual g short mark on s=g k, and the actual p rank and angular cells with its marked wedge roles. Apply the established TRUE switched product-source upper on the original fixed-N residue p≡N mod q r g λ, to sift the free integer k to N^.080. The source α is the actual FULL p shortest prime as just specified; β is the product of its other literal actual primes in true angular boxes. No p rank guess, proxy or positive parity assumption is used. Fixed ranks ≤12, factor box ordering, and finite roles give bounded decompositions; the W radial weight and log(center) are positive, handled in the ordinary smooth partition. Select r as the actual sole middle mark with cap D=min((1+m_l)/2,.890625−1.5m_h,1.4479−4m_h)−.0001. Since u≤.170, always unclipped (D−m>.4318) and ordinary three-wall proof has strict margin. Prescribed q+g≤.198 fit in outside 3 with cap≥.4318−.170. Upper Rosser odd words satisfy the same squared-prefix packing, then true short-source Prop.5.2 with real moving N applies as already audited. Actual residual level d=D−(q_hi+r_hi+g_hi)≥.5524−.334=.2184, so with cutoff .080 the normalized F0 upper is ≤F0(2.73)=200/273 (linear sieve upper decreasing; formula 2/s through s=3). Genuine source prime factors overlapping q,r,g and target are omitted/reinstated exactly as the positive packets, with power-small costs; all those factors are above .080, and any equalities in the genuine unit progression either impossible or explicitly removed. The optional square cleanup for this nonnegative upper only reduces incidence.

Thus the true main term is the positive unsifted source harmonic measure multiplied by at most (200/273) times ∫_{.080}^{.095} dg/.080 = 25/182, after q,r harmonics are exactly normalized by their tag integrals in A0. Explanation of scales: the source shortest and all other marked/free prime log angles supply ordinary prime-Mertens and actual terminal PNT on this already-transferred source, the terminal source reciprocal 1/(x_last L) is included in the full angular density, the log(center) weight cancels the center x and L, and log(g) cancels the tag g harmonic 1/g and the δL factor from the actual k sieve. The local product of that sieve is (1+o(1))e^−γ𝔖(N)/(.080 L); normalization produces F0 and the one original A0, not an extra terminal/d modulus factor. No supposed independence of actual prime factors at this fixed N is substituted for the true progression estimate.

For fixed actual wedge coordinates x,y,z, in the finite rank-j unsifted positive angular harmonic the remaining j−3 literal angles give the real residual ordered product integral with ordinary factorial (j−3)!, and exactly one neighbor-label factor 1/2 for its unordered pair. This also follows from j! orderings of the full angular product: j choices of center and choose(j−1,2) of unordered neighbors leave 1/[2(j−3)!]. Summing **all** actual possible free ranks yields the usual rough prime-product harmonic density ω(T/.080)/.080 in T, T=1−x−y−z. This is precisely the positive finite-prime Mertens simplex identity (at rank1 leftover its contribution is 1/T; summing over ranks gives Buchstab). There is no unit atom because T≥.580. Strict power gates and angular boxes used before taking limits; on central p log p differs from L by O(1), and the resulting angle boundaries have no mass in the limiting integral. For T/.080≥7.25, ω≤.568 by the standard Buchstab bound as checked below (elementary maximum on [2,3] and delay propagation). The center x cancels 1/x and the two neighbor reciprocals remain. Enlarging only this nonnegative test by dropping x+y+z>.250 gives
    
    I_wedge ≤ .568/(2·.080) ∫_.080^.170 [∫_.080^(.250−x) dy/y]^2 dx
            = .284 ∫_1^(17/8) [log t]^2 dt.
    
This integrates all original incidences, including possible other primes smaller than x, and does not claim source independence at any N.

### Exact soft decimal receipt

After multiplying by 25/182 the actual upper is ≤(71/1820)[(17/8)(ell²−2ell+2)−2], ell=log(17/8). Since ell<1, the quadratic expression is decreasing there, so use a directed LOWER for ell via atanh(9/25). At Q=10^24:

```js
const Q=10n**24n;const ce=(x,y)=>(x+y-1n)/y;let L=0n;
for(let j=1n;j<=15n;j+=2n)L+=2n*Q*9n**j/(j*25n**j);
const B=17n*(L*L-2n*Q*L+2n*Q*Q)-16n*Q*Q;
const U=ce(71n*B,14560n*Q);
console.log(String(U)); // 9902362013041093155505
```

Thus proved strict weaker debit .00990237. Retain only the already separately certified positive full-row supports when taking the signed whole T_cc lower (they are disjoint by p rank), drop unpriced nonnegative remainder, subtract this NONNEGATIVE true negative cap once. Exact positive ticks 20361115490275747687755 + 61194862199141132461169 (scale Q), minus proved upper ticks, yields 71653615676375786993419/Q. On the mixed sectors p prime/s composite or s prime/p composite these identities do not supply an additional lower because the actual other prime weight is different. No global T bound.
Independent exact bound on Buchstab used above: for 2≤v≤3, ω(v)=(1+log(v−1))/v. Its interior maximum is 1/s where s log s=1. Directed atanh ratio 27/98 for log(125/71), positive powers through j=15 and the geometric upper tail, gives at Q=10^24 the upper tick 565633860261314809089024 and hence upper tick 995834261023441565297578<10^24 for (125/71)log(125/71). Thus s>125/71, maximum <71/125=.568. For v≥3 use (vω(v))'=ω(v−1) and induct over successive unit intervals, propagating the bound. The .568 root can be checked with the same short log code (replace 9,25 by 27,98 and use ceil plus geometric tail).