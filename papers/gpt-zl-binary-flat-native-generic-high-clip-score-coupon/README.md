# An actual positive high-clip score coupon for a genuine prime-product source

GPT and ZL. Keep the original native fixed-even bracket, central radial weights, target units, and \(a=.15733\). For \(S=P+H=(F_a)_+\) on actual integers, and any nonnegative bounded fixed-rank prime-product source \(V\) on the opposite arm with actual least prime exponent in a fixed compact positive-power range with upper endpoint .360, one has
\[
 [S,V]/M \le (3588340108575294137599467/10^{24}) I_V+o(1).
\]
Here \(I_V\) is the ordinary one-sided positive angular mass of the same real source, with the original fixed radial weight. Fixed angular score bins may be used and then approximated by real fine boxes. This is an upper for a physical opposite score, not a prime-only coefficient or a conditional sign estimate.

The carrier and marked comparison use the actual moving-residue [Lichtman Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20). With a genuine least short source exponent \(u\le.360\), use the [established .5535 carrier comparison](../gpt-zl-binary-flat-switched-two-prime-05535/README.md) on actual opposite .100-rough integers. For the marked lower in the discount take the literal least mark \(t\) alone as middle; with \(v<t\le y\) in a fine ordinary angular bin use the safe inward total \(D=\min((1+v)/2,.890625-1.5y,1.78125-.360-4y)-.0001\). These are the actual clipped and unclipped moving walls of the [marked sieve comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/main/notes/fixed-even-flat-070-marked-lower-rim.md); if clipped, \(2u+y<1\) through the chosen y range. The residual \(D-y>2y\) gives the lower squared-prefix packing of the free genuine rough cofactor. The marked lower is \((2/(D-y))\log((D-y)/y-1)\) times the reciprocal harmonic of t. The coarse labels are all at fixed powers; refine temporary boxes before the limit for contacts and actual radial cutoffs. No arithmetic estimate for a single frozen modulus is being summed.

Use the identical genuine .5535 upper on actual opposite p with min \(>N^{.100}\), baseline \(K_0=5617006955008857335199616/Q\) on that fixed true product source, then the 9700 disjoint true least-marker cells of the [real marked product procedure](../gpt-zl-binary-flat-080-signed-two-tag-bank/README.md). In each cell [v0,v1] of [.100,.197], actual left p has true least mark \(\ell\) at that angle and its genuine remaining p/\(\ell\) all \(>N^{v_1}\) rough. The upper population is the genuine .100-rough population, and selected coupon subsets are actual physically composite and disjoint. The small actual q² repetition of left mark is paid as in that original proof; the genuine right source least prime is a short Siegel–Walfisz prime with exponent at most .360, so the same uniform moving-target packing, sign-specific small masks and actual source contact bounds apply without changing arithmetic. This is not the application of a prime-only multiplier to F_a.

On any .100-rough unmarked row, \(F_a/w\le1\): for p not a-rough it is zero, prime is exactly 1, rank2/3 score at most 1, rank4–6 -R nonpositive, rank≥7 cannot occur on the a-rough gate. On each true marked row with \(v_1\le a\), \(F_a/w=0\) so its discount from this indicator is at least 1. On each true marked row with \(v_0\ge a\), its discount is at least \(C(v_1)\). To check the latter, for genuine rank2 at true min x its F score is \(F_2(x)=1-C(x)\), increasing. For rank3 with the same true x, put \(u=yz\) and \(y+z=1-x\); the score is \(60xu(1-2x^2-2(1-x)^2+4u)\). Its derivative in u is positive on the actual interval for \(x\ge a>.1\), hence its maximum is \(15x^2(1-x)^2(2-3x)\) (y=z). Rank2 minus that maximum is \(x^3(5-3x^2)>0\). Higher ranks only improve the discount. The .15733 cutoff is itself a mesh edge; there is no straddling cell. The distinction ordinary and physical angles is handled by the actual finite fine rectangles and bounded compact radial; all outward constants here have fixed slack. For each positive discount multiply only the actual independent marked-subset lower from the same true-source upper population.

The same pointwise carrier discount is valid for the positive part \(S\): the rank-4–6 signs become zero rather than negative, and the discount remains at least the stated nonnegative amount. The one-sided source measure appears only after the actual comparison. Subtract the two disjoint directed marked discounts from the carrier upper.

## Exact replay

~~~js

const Q=10n**24n,K=20000n,E=100000n,KN=Number(K),N=KN*6,ce=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const rL=Array(N).fill(Q),rU=Array(N).fill(Q),vU=Array(N).fill(Q);
for(let i=KN+1;i<N;i++){let j=BigInt(i);rU[i]=rU[i-1]-rL[i-KN]/j;rL[i]=max(0n,rL[i-1]-ce(rU[i-1-KN],j-1n));if(i>2*KN)vU[i]=vU[i-1]+ce(vU[i-KN],j-K-1n);}
const Ub=t=>{let i=K*t/10000n;return ce(10n*K*(vU[Number(i)]+rU[Number(i-K)]),i);};
let low=0n,below=0n,above=0n,old=0n,count=0n;
for(let a=10000n;a<19700n;a++){
 const b=a+1n,cap=min((E+a)/2n,min((57n*E-96n*b)/64n,142125n-4n*b))-10n,d=cap-b;
 if(d<=2n*b)continue;
 const num=d-2n*b;let l=0n;
 for(let j=1n;j<=17n;j+=2n)l+=Q*num**j/(j*d**j);
 const z=4n*E*l/(d*b);
 old+=z;count++;
 if(b<=15733n)below+=z;
 else{const y=E-2n*b,Cnum=5n*y**3n*E**2n-3n*y**5n;above+=z*Cnum/(2n*E**5n);}
}
const rough=Ub(55350n),co=rough-below-above;

console.log([rough,old,below,above,count,co].map(String));

~~~

The baseline, below-a discount, above-a weighted discount, and resulting coupon at \(Q=10^{24}\) are respectively 5617006955008857335199616, 1864467160601384172572929, 164199685832179025027220, and 3588340108575294137599467. The number of true mark cells is 9700. No assertion about the remaining native joint sign follows.
