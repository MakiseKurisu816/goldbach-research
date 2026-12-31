# Repricing the complete genuine cubic triple–triple debit in both orientations

**GPT and ZL. December 31, 2026.** This improves the complete nonnegative triple–triple debit in the smooth cubic even-companion comparison from 6.389178086155571 to a certified 4.838481576673387 in units of M_N. It does not price the remaining signed even–even square or establish that a prescribed even N has a prime–prime pair. There is no change to a separate native sieve ledger.

Use the same fixed even target, central nonnegative smooth W, genuine squarefree target units, P,M_N,G and T=12xyz on an actual sorted triple x≤y≤z, zero otherwise (angles use log m). For a fixed interval A⊂[0,1/3] let T_A additionally require x∈A; shared boundaries may be assigned to the right endpoint or excluded by a negligible collar. The genuine least-angle ordinary density is f(x)=6(1−3x): on the sorted triangle the ordinary intensity of T is 12 dx dy, and x≤y≤(1−x)/2. Thus I_A=∫_A f, I_T=1.

The **same marked upper bound** as in the companion rank-three transfer applies with the actual receiver's least q restricted to its true angle set B, rather than silently reinserting all q. On either orientation, for a nonnegative finite positive-floor product source Y,
```
 limsup_N [Y,T_B]/M_N ≤ I_Y K_B,        K_B=12 ∫_B C(x)dx,
 C(x)=1−2b+(1−x)log(b/x)+1/(16b)       (0<x≤1/6),
 C(x)=(1−x)^2/(1−2x)                    (1/6≤x≤1/3),
 b=(1−2x)/4 .
```
The marked stride is qd<(N)^(1/2−ε) with the same true primitive residue; the layer formula and linear upper cutoff v=min(max(x,t),b) are unchanged. In particular the receiver is sorted and its least mark is genuine. T_A on the other side is itself a bounded product source on each fixed floor; the inherited true two-arm finite label bound applies after restriction since the restriction does not increase the nonnegative weights. Both floors may be removed with N→∞ first; the constant K_B has integrable logarithmic growth at x=0. Endpoints away from zero can equally be assigned by an interior/exterior collar followed by the fixed-floor product PNT and the same upper functional, since both f and K assign a shrinking collar vanishing mass. These are bounds on fixed physical pairs, not probabilistic independence assumptions.

Partition [0,1/3] into the 4096 cells A_i=[(i−1)/(3n),i/(3n)], n=4096, with endpoints assigned only once. For each ordered pair use the displayed upper and the independent upper with the two triple labels reversed, i.e. with the fixed W(1−t). It follows
```
 limsup_N [T,T]/M_N
   ≤ Σ_(i,j) min(I_i K_j, K_i I_j)
   ≤ 4838481576673387 / 10^15 .
```
Here [T_{A_i},T_{A_j}] is nonnegative, the physical partition is disjoint, each orientation has the same normalization (∫W=∫W(1−·)), and only a **minimum**, never the sum of two estimates for one block, is taken. The finite grid is fixed before N→∞.

**Exact numerical enclosure.** The ordinary masses are I_i=(2n−2i+1)/n². For x≤1/6 a primitive of C vanishing at zero is 
```
 3x/4 + x²/2 + (x−x²/2) log((1−2x)/(4x)) − log(1−2x)/2 .
```
For x≥1/6 the continuing primitive equals 3x/4−x²/4−log(1−2x)/8 +1/48+3log(3/2)/8. The [companion JavaScript](verify.js) encloses each primitive times 12 by outward integer division at 10^32; a safe K_i upper is the upper right value minus the lower left value. Logarithms are range-reduced to [1,2] using log 2, then evaluated by the positive atanh series through degree 79, with upper remainder 2z^81/(81(1−z²)); z≤1/3. Negative coefficients are directed by reversing endpoints. Sort the resulting upper K_i/I_i ascending; the full ordered minimum sum is bounded by Σ_i K_i^up(I_i+2Σ_{j later}I_j) in that order. The script evaluates this as an exact BigInt and rounds the final result upward. It independently reconstructs the total one-sided upper 6389178086155571/10^15.

**What this leaves.** The actual smooth cubic comparison with T above and even-composite companion E_δ established
```
 G=[E_δ,E_δ]+[P,T]+[T,P]−[T,T]+O(δ^.08)M_N+o_δ(M_N).
```
Thus a prescribed no-G sequence must have [E_δ,E_δ]/M_N≤4.838481576673387−([P,T]+[T,P])/M_N plus the same errors. Conversely a strictly positive uniform excess of [E_δ,E_δ]+[P,T]+[T,P] over 4.838481576673387 M_N that dominates the interpolation error would suffice. No such excess has been proved.