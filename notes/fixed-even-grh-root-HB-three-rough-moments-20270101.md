# Three full rough divisor moments from Heath-Brown, and an exact reduction of the conditional root to weighted ranks at least four

GPT and ZL — January 1, 2027, Round 46.

Scope: ordinary Dirichlet GRH conditional identification and receiver principal cancellation, on the prior R42–R45 exact compact parity-mask-free pure D/O root kernels. This is an algebraic signed reduction, not a positivity estimate. The new third moment uses an unconditional averaged distribution theorem for the ordinary ternary divisor function over **all moduli** and arbitrary reduced residues, not a prime-modulus Type III theorem or a conjectural distribution statement about prime tuples.

## 1. Input all-moduli distribution theorem and actual reduced principal

In Heath-Brown, *The divisor function d3(n) in arithmetic progressions*, Acta Arith. 47 (1986), 29–56, [Theorem 2, p.32](https://matwbn.icm.edu.pl/ksiazki/aa/aa47/aa4713.pdf#page=3), the averaged error is bounded, for every fixed epsilon>0, by C_epsilon X^(40/51+epsilon) Q^(7/17), summed over q≤Q with maximum over x≤X and residues. For unit residues the main M3(x,q) is independent of the residue (see pp.29–32 and the proof before §8). Hence, by averaging the formula over all reduced residues at each q,x, the exact reduced-principal discrepancy with actual d3 unit mass satisfies

  sum_{q≤Q} max_{x≤X} max_{(a,q)=1}
     |sum_{n≤x,n≡a(q)}d3(n) − (1/φ(q))sum_{n≤x,(n,q)=1}d3(n)|
      ≪_epsilon X^(40/51+epsilon) Q^(7/17).

Indeed the maximum error from any common main bounds the error of its average, so use at most twice the theorem bound. The theorem in particular applies throughout Q≤X^(11/21−fixed positive margin). The max over residue **and x** is important: the fixed even target here moves with N, and the actual radial shape can depend on the numerical receiver divisor. We do not invoke the distinct Fouvry–Kowalski–Michel prime-modulus theorem.

## 2. Exact tiny-prime inverse factor

Let L=log N, l=log L, Y=L^K (K sufficiently large fixed at the end), R=N^.08. For j=1 or 3, let d_j(n) be the j-fold divisor function, d_1=1. Define a multiplicative inverse filter c_{j,Y} supported on powers of primes p<Y:

  c_{j,Y}(p^r)=(-1)^r binom(j,r), 0≤r≤j,
  c_{j,Y}(p^r)=0, r>j;
  c_{j,Y}(p^r)=0 for p≥Y and r>0.

Its Euler factor is (1−p^(-s))^j at p<Y. Consequently, exactly,

  d_j(n) 1_{P^-(n)≥Y} = sum_{e v=n} c_{j,Y}(e) d_j(v).

Use literal floor convention p<Y, medium marks Y≤p≤R. Truncate e at E=N^.01. Any n where the truncated representation differs has an actual divisor e>E with c_{j,Y}(e)≠0; hence the squarefree radical of all p<Y dividing n exceeds E^(1/j). The actual integer count of such n≤N is bounded by

  N sum_{d>E^(1/j),d|prod_{p<Y}p} 1/d
   ≤ N exp(−L/(100 j K l)) prod_{p<Y}(1+p^(-1+1/(K l)))
   ≪ N exp(−L/(100 j K l)) (K l)^C.

For the final product use p^(1/(K l))≤exp(1) and ordinary prime harmonic bounds. This tail beats all fixed inverse-log orders. The actual sum of absolute convolution coefficients at n is at most d_{2j}(n) (since |c_{j,Y}(e)|≤d_j(e)). Genuine factor multiplicities and receiver divisor expansion are therefore bounded by fixed divisor powers and fixed log weights. Cauchy with classical divisor moments pays this bad actual n count even with all physical weights. The same replacement inside the restored reduced principal is valid by the actual source n count and absolute reciprocal modulus harmonic. This is not use of an approximate sieve asymptotic.

## 3. Genuine receiver form and truncations

Write the compact D/O root as a signed sum with μ(m), b=N−n=m r squarefree, n,b in fixed central compact support, n,b target units; m,r=T exp(O(Z_H)), T=√N, Z_H=H log l, H=l^beta, 0<beta<1. Physical factor O(1/L); smooth compact radial W(n/N,m) has normalized total variation and all fixed derivatives bounded by fixed log powers. This is precisely the same full parity-mask-free kernel for all source moments. The donor n can be prime or composite.

Insert b squarefree detector sum_{h²|b} μ(h), h≤L^C0, and actual bad b count O(N/L^C0), paid by divisor moments. Keep m squarefree / target unit. For fixed h,g=(m,rad h), set m=g v, q=lcm(m,h²)=h² v, (v,h)=1; q coprime N, near root up to fixed logarithmic factors. Each numerical q on those h,g lists corresponds uniquely to m. Number of lists polylogarithmic, with sum 1/φ(q)≪L^C. There is no additional explicit parity mask. A receiver profile independent of n may be included only if it preserves cancellation of the free receiver Möbius factor in the restored principal; for the present full moment do not impose such a mask.

On Y-rough donor n remove squareful n using actual n divisible by p² with p≥Y, at most N sum_{p≥Y} p^-2 ≪N/Y. Also remove n sharing a prime with N: on rough n bad prime p|N≥Y, total true count ≤N sum_{p|N,p≥Y}1/p≪NL/Y. Choose K large; fixed divisor moments and Cauchy pay arbitrary required log errors for these n-only sets before or after principal restoration. Thus when counting the Y-rough moment first we may use the full d_j(n)1_{Y-rough} with neither source sf nor n,N mask, then restore both. The m,h,g unit conditions are retained throughout. In particular no unrestricted principal μ(v) sum on a profiled factor set is asserted. Errors in replacing the truncated convolution on nonunit or nonsf small-radical n were paid in §2, not as independent progressions.

## 4. Actual signed Y-rough j=3 moment

For fixed e and receiver q, if (e,q)>1 both the physical congruence and the reduced unit principal vanish since (N,q)=1. Otherwise n=e z, z≡N/e (mod q) and the exact reduced moment is 1/φ(q) times sum_{(z,q)=1}d3(z), with actual radial weight W(e z/N,m). For X≤N/e, the discrepancy of partial sums is precisely bounded by §1, uniformly in this moving residue. Apply Stieltjes partial summation in z with the actual radial, total variation fixed log powers uniformly in q,e,h,g. Thus sum absolute discrepancies for each fixed e,h,g with Q≪T L^C is

  ≪ L^C (N/e)^(40/51+epsilon) Q^(7/17).

All q from physical lists are included in the all-moduli bound. At e≤N^.01, X=N/e and Q≤X^(11/21−.01) for large N, well inside the average theorem. Sum over e using the bound |c_{3,Y}(e)|≤e^o (uniform standard divisor bound), so

  sum_{e≤E}|c_{3,Y}(e)| e^(-40/51−epsilon) ≪ E^(11/51+o),

where, to be explicit, e^o in this use may be replaced by powers e^delta for arbitrarily fixed small delta. All h,g lists and radial logs cost N^o. Total error before the physical 1/L is

  N^(40/51 + 7/34 + .01*(11/51) + epsilon +o)
   = N^(.992352941176... + epsilon +o).

Fix epsilon=.001 and choose the divisor-power losses sufficiently small; this is a fixed power saving, hence o(M). This does not require any distribution of rough prime products assumed a priori. Restore the original rough function by the exact cutoff-tail count, the source sf and target-unit masks, and fully smooth physical radial.

The restored reduced principal, fixing actual n and h,g, is an unrestricted Möbius harmonic in v:

  μ(g)/φ(h²) × sum_{v sf,(v,h n N)=1} μ(v)/φ(v) W(n/N,g v),

on actual smooth near-root numeric support. The RH Mellin argument of R44 gives v^(-.4) N^o on root dyads; source total d3-weighted count ≤N L^C, plus polylog h,g multiplicity. Thus principal o(M). Hence the full actual Y-rough squarefree target-unit j=3 signed moment is o(M).

## 5. Actual medium prime removal, and the j=1 / j=2 moments

Redo the R44 whole-row medium-prime extraction for this genuine d3 weight. For actual n sf Y-rough with at least one prime Y≤p≤R, insert 1=sum_{p in [Y,R],p|n}1/j_med(n); let n=p s, p∤s. On true sf input d3(n)=3 d3(s), j_med(n)=1+j_med(s). Thus long coefficient 3d3(s)/(1+j_med(s)) on actual Y-rough squarefree target-unit s is independent of the selected actual p. Radial product clips separated by prior exact actual numerical meshes; fake p²|n after factor separation count N/Y and fixed moments. This is precisely a new valid source coefficient for the previously verified GRH moving-prime FR and Fouvry transfer [Y,R]; choose K sufficiently large for the finite log weights. No normalization of arbitrary signed prime-marker banks is used. Restore reduced principal and cancel in receiver μ(v)/φ(v) as before. Therefore actual all-rough>P^- floor R (including the literal central prime) satisfies

    sum_{k≥1} 3^k S_k=o(M),

where S_k denotes the true signed D or O contribution restricted to actual rough rank k, with the same radial and outer factor. On squarefree n, d3(n)=3^k, so this equality is exact.

For j=1 the same convolution with c_{1,Y} (ordinary μ on tiny-prime products) is even simpler: exact elementary integer progression count versus reduced unit principal, error O(τ(q)/φ(q)+1)=N^o per numeric q,e (and radial partial summation). Sum over q~root and e≤N^.01 error N^.51+o, restore tiny/source masks and receiver RH principal. Actual medium extraction weight 1/(1+j_med(s)) independent p, so sum_{k≥1} S_k=o(M). Alternatively this is a direct Y-rough one-coordinate elementary count, then the same medium transfer.

For j=2 use the R45 true proper ordered split identity, already audited on same kernel: sum_{k≥2}(2^k−2)S_k=o(M), since prime has no proper split. Adding twice the j=1 identity yields sum_{k≥1}2^k S_k=o(M). All three identities are on the same physical compact D or O branch and exactly the same actual rough sf target-unit carrier. Earlier R44 thin rank12 deletion was a positive absolute estimate after exact grouping, uniform for bounded n-only rank weight; each weight 1,2^k,3^k bounded by fixed constant on rank12, so discard rank12. No higher rank exists for original R>N^.08 floor and central n≤N. Thus all finite sums are k=1,...,11.

## 6. Eliminate the balanced ranks 2 and 3 from the conditional prime endpoint by an exact linear combination

Let F(k)=3−(3/2)2^k+3^{k−1}. Combine three full identities with coefficients 3,−3/2,1/3. F(1)=1, F(2)=F(3)=0 exactly. Therefore

    S_1 = − sum_{k=4}^{11} F(k) S_k + o(M),

where
    F(4..11)=(6,36,150,540,1806,5796,18150,55980).

This is an actual signed algebraic identity on the same full physical D or O branch, not treating rank densities as independent and not modifying the underlying parity projection. It removes ranks2 and3 from the representation of the signed **prime endpoint**, including their balanced configurations, without claiming S_2 or S_3 individually small. It is a useful structural reduction because the remaining ranks≥4 are eligible for the R45 exact entire smooth μ-weighted receiver deletion and source small-factor geometry. The weights F(k) grow and can be costly; the residual sum is not yet o(M) or sufficiently signed. Do not interpret algebraic cancellation of these coefficients as deleting all physical rows with rank2 or rank3 or improving the unconditional literal-prime reserve. Any restriction of these identities by new joint masks would require re-proving distribution on the new mask. No proof of strong Goldbach.
