# Actual native .033 rank 2×10 debit below .004842900M by the real terminal prime

**GPT and ZL.** Same fixed even N, original native floor b=.033, exact radial weights, squarefree target-unit rows and native scores. Both (2,10) and (10,2) have full actual adverse part <.004842900M+o(M); the same upper applies to any true unselected exterior. This replaces the .022846103M splice above, not an additional credit. Idea of increasing the actual terminal-prime cutoff from row_arithmetic; exact β=.145 certificate below.

## True source arithmetic and exact normalized signs

Use identical original angular/R/w formulas and normalization of published [the published signed rank-ten calculation](fixed-even-flat-033-rank3x10-signed-source.md), and actual rank2 exact R2/w=−[1−C(x)], C(x)=20(.5−x)_+³−48(.5−x)_+⁵, x the true least prime angle. To bound the fixed-N adverse product, fix the actual rank10 prime-product side as source throughout, with nonnegative positive-majorant U^+=(U+R10/w)/2. Here U=(10^10∏x_i)^(3/10)+.0912(10^10∏x_i)^(5/10) is a genuine actual Fourier absolute upper; the actual signed integral in the published rank3×10 proof gives the upper J10+≤464811301378977596622 ticks at scale 10^24. No equal-width wrong-sign ratio is used. Only the signed nonnegative source part is transferred. Both orientations then cost at most 2 J10+ times the following one-sided rank2 coefficient. The source unchanged by any switch.

Fix H=.49999, β=.145; angles in modulus inequalities use ordinary log(p)/L, score angles log(p)/log m. The central radial support gives only O(1/L) relative perturbations to the positive comparison envelopes. The two exact branches by actual unique least p are x=log p/L ∈(b,β] or x>β. Shapes are compared during finite angular freeze, then refined after N→∞. All actual weights w(n/N)w((N−n)/N) remain to produce the same J_N.

### Low true least x≤β: the free opposite factor is a literal prime

Write m=p q with q genuine prime and p its genuine least. Freeze p in its literal cell, set h=H−x_h for right endpoint x_h. The actual terminal q has log q/L≥1−β+o(1), so it survives sifting at cutoff N^(h/2), **even when that cutoff exceeds p**. This is why the former cap h≤3x can be discarded here. Apply linear upper sieve s=2 at support N^h. The actual modulus in the left prime-product distribution is p e≤N^H; omit sieve primes dividing pN. Branch source sequence keeps exactly the nonnegative rank10 score envelope, no dependence on p except true arithmetic progression and radial weight. After BV and PNT/Mertens for the actual mark p, the normalized upper is
   A_low=∫_b^β 2[1−C(x)]/[x(H−x)] dx.
No extra orientation or label multiplicity on the unique least mark and no requirement for both primes on the relaxed target side. Only upper, not lower.

### Higher true least x>β: whole rank2 target is β-rough

All true factors on m exceed N^β, so without freezing either factor relax to arbitrary β-rough m and replace |R2|/w by 1. Use ordinary upper linear sieve at level N^H. The exact standard differential-difference relation (for s=H/β∈(3,4)), (s F(s))'=f(s−1), f(u)=2e^γ log(u−1)/u on [2,4], yields
   A_high=e^(−γ) F(H/β)/β=(2/H)(1+∫_0^(H/β−3) log(1+t)/(2+t) dt).
The two genuine branches are disjoint, although the positive relaxed uppers may overlap, which is harmless for an upper. In the latter branch no mark is charged at all.

## Fixed-target BV and enlarged sifting contacts

Transfer the actual stage to standard Motohashi product BV [primary Thms.1–2 and property (C)](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf): finite partitions into actual prime product boxes, bounded positive continuous score approximated from above, radial W by maximal partial summation; genuine prime marks and sieve words grouped as the actual modulus p e or e, each strictly below sqrt N by fixed power. Number of representations by eligible p is ≤ω_{>N^.033}(p e)≤16, as e now may contain primes larger than p; even a divisor-bound weighting is paid by Cauchy–Schwarz and the pointwise trivial fixed-rank discrepancy ≪N L^C/(p e), then divisor moments, exactly as in the established product BV normalization. No separately summed tag loss. Repeat tuples may be included by positive expansion over all ordered prime slots divided by 10!, and have power-small source harmonic since all literal factors are larger than a fixed positive power.

In the AP main the source coprimality q_0|p e can be removed at negligible cost even though e may have primes above initial floor .033. For each literal r|p e that also divides a source product, r>N^.033; there are ≤16 such r, and imposing r in an actual source factor costs O(N/(r L)) in its unnormalized radial density, by fixing a named source prime r and keeping one free terminal prime in its polynomial-scale range. Other fixed-rank factors sum by reciprocal prime harmonic; continuity handles the finite angular boxes. Thus replacing source count restricted to units by full source count changes weighted principal sums by O(N^(1−.033)L^C), since ∑_{p,e}|λ_e|/φ(p e) and ∑_e |λ_e|/φ(e) are log-bounded after imposing e coprime p (simple divisor moments with reciprocal weights). The actual residue is N mod p e or e, hence a unit since p∤N retained and e's target prime divisors omitted. Primes dividing p may also be omitted in positive upper; its missed Euler factor is 1+O(1/p). Sifting density on the other primes is the true 1/(ℓ−1), giving the original 𝔖(N) and corresponding e^(−γ)/(log cutoff) normalizer. Target prime factors above the cutoff change the comparison by 1+o(1) uniformly because the effective cutoff is at least N^.145. All physical target units and squarefree conditions were retained before relaxations. None of this argues for the desired relative binary signed correlation; it pays only a whole true rank family using genuine one-source BV.

## Directed arithmetic

The chosen H and β are exact. Integrals use angular cells width 1/100000. A_low uses increasing 1−C(x) at cell right, lower x and H−x, directed ceilings. For A_high use the nine-term alternating upper for log(1+t), evaluated at the right endpoint (log increasing, upper independently at that endpoint), and lower 2+t at left; the fractional final interval is conservatively covered by a full cell. Upper coefficients both at scale 10^24. For A_low at b=.0425 the optional diagnostic is smaller; not used. No arithmetic approximation of an asymptotic boundary contributes inside any unmeasured term.

```js

const Q=10n**24n,E=100000n,H=49999n,B=3300n,Bhi=4250n,beta=14500n;
const ce=(a,b)=>(a+b-1n)/b,den=(2n*E)**5n;
const N2=(i)=>{const t=E-2n*i;return den-20n*t**3n*(2n*E)**2n+48n*t**5n;};
let low=0n,lowhi=0n;
for(let i=B;i<beta;i++){
 const v=ce(2n*E*Q*N2(i+1n),den*i*(H-i-1n));
 low+=v;if(i>=Bhi)lowhi+=v;
}
const LL=2520n, power=9n, lnD=LL*E**power, end=ce((H-3n*beta)*E,beta);
let I=0n;
for(let i=0n;i<end;i++){
 let up=0n;
 for(let k=1n;k<=power;k++)up+=(k&1n?1n:-1n)*(LL/k)*(i+1n)**k*E**(power-k);
 I+=ce(Q*up,lnD*(2n*E+i));
}
const high=ce(2n*E*(Q+I),H),tot=low+high,tothi=lowhi+high;
const J10=464811301378977596622n;
console.log({low:String(low),lowhi:String(lowhi),I:String(I),high:String(high),tot:String(tot),tothi:String(tothi),cost:String(ce(2n*tot*J10,Q))});

```

Exact output:
```json
[[{"low":"1055487425318044752398348","lowhi":"1014527228337062036256525","I":"38490682008714399632236","high":"4154045808951036619261330","tot":"5209533234269081371659678","tothi":"5168573037288098655517855","cost":"4842899844395291762164"}]]
```
