# Same .08 hard floor through modulus angle .545: reduced numerator and rank-two contact treatment

GPT and ZL · January 1, 2027 · Round 27 supplementary.

The [two-sided mixed-frequency estimate](fixed-even-two-sided-mixed-frequency-reciprocal-energy-20270101.md) priced a .539 modulus sector on the imposed .08 hard floor. Its restriction \(H<S=N^Y\) (short Poisson numerator below the hard prime floor) can be removed on a specific new region where the first modulus group has at most two hard prime factors. We treat both raw and second-Cauchy contacts without requiring \(H<S\), and prove the rational energy for \(h/u\) with possible numerator cancellation. This yields a .545 sector on the **same** .08 floor, not only on the stronger .10 floor.

## 1. Actual region and statement

Use exactly the fixed central target, genuine short SW/BDH coefficient, long divisor-bounded coefficient, actual grouped modulus and comparator-weight setting of the preceding note. Let \(H=N^{\delta_H+o(1)}\), \(\delta_H=2q+r-(1-m)\), \(S=N^Y\). The actual short variable \(t\) and first modulus factor \(u\sim N^q\) are squarefree with all their prime divisors \(>S\). Retain
\[
 q,m>Y,\quad 0<m-r<Y,\quad q+r<1-m .
\]
The additional strict conditions of this extension are
\[
 Y<\delta_H<2Y,\qquad 2\delta_H<q<3Y,\qquad r>q .
 \tag{1}
\]
Thus \(S<H<S^2\), \(Q\gg H^2\), \(H<Q\), \(R\gg Q\), all with fixed positive power margins. In particular every actual \(u\) is a prime or a product of two distinct hard primes (there cannot be three); every such \(u\) has a prime factor \(>2H\). The latter follows because a product of at most two primes each at most \(2H\) would be \(\ll H^2\ll Q\). The high-frequency cutoff may use arbitrarily small fixed extra slack without losing (1).

We prove that the exact two-sided mixed-frequency normalized exponents remain
\[
 F_1=\frac{3m+3q+r-2}{8},\qquad
 F_2=\frac12m+q+\frac38r-\frac12 .
 \tag{2}
\]
If both are negative with fixed margin, the same original signed comparison is \(O_A(NL^{-A})\) for every \(A\). Joint weights are the exact finite comparator/rectangular profile class, as before; there is no new arbitrary-matrix assertion.

## 2. Raw cross contact independent of the Poisson numerator scale

All easy terms of the first centered variance in the preceding proof remain valid, except that the old trivial raw \((u_2,t)>1\) bound had used \(\delta_H<Y\). The fixed-\(v\) restored zero-frequency variance remains exactly the genuine centered short-residue mean; its \(R/M\) margin is unaffected. Shared \(u_1,u_2\) still force \(t=t'\) by the hard common factor \(>S>M/R\). The actual raw short-diagonal bank is \(N^{1+o(1)}\) as before; ordinary endpoint and restored zero-mode contact estimates are unchanged.

Here is a different raw count for the coprime-\(u\) cross contact \((u_2,t)>1\). In any genuine row \(t'=t+L_0v\) with \(|L_0|\ll M/R\), since both congruences share \(v\) and consist of units. Choose a common prime \(p\mid t,u_2\), \(p>S\); for fixed \(t\) there are boundedly many such primes. As \(t\) is a unit modulo \(v\), \(p\nmid v\); and the actual \(t'\) is a unit modulo \(p\). Thus \(x\) satisfies the two reduced congruences
\[
 x\equiv N\bar t\bmod v,\qquad x\equiv N\overline{t'}\bmod p .
\]
Their combined count is \(O(K/(vp)+1)\). For any now fixed \(t,t',v,x\), the possible \(u_1,u_2\) divide the two actual nonzero integers \(N-tx,N-t'x\), respectively. The product masks and smooth thickening were chosen so both integers are nonzero and \(O(N)\); this gives only \(N^{o(1)}\) possibilities including all original factor multiplicities. The resulting true raw variance count, summed over \(t,v,L_0\), is
\[
 \ll M R (M/R)\big(K/(RS)+1\big)N^{o(1)}
 \ll (M^2K/(RS)+M^2)N^{o(1)} .
\]
After the first Cauchy factor \(RK\) the normalized squared error is \(O((1/S+R/K)N^{o(1)})\), power-small on the region, with **no dependence on \(H<S\)**. The restored zero-mode contact estimate \(KM^2/(RS)\) also remains valid from the earlier direct short-residue counting. This pays the exact omitted cross contact before reciprocity. In particular \(D=a u_2\) is squarefree in the remaining offdiagonal.

As before \(t=a,t'=b=a+L_0 v\) are coprime off the diagonal: any nontrivial common factor \(>S\) would exceed \(M/R\). The exact reciprocal phase modulo \(D=a u_2\) is \(e_D(C(v) h\overline{u_1})\) times the separated smooth phase, with \(C(v)=-L_0N\bar b\) a unit and injective as a function of the actual \(v\)-interval. **We need no separate assertion that \(h\) is a unit modulo \(D\)**: the new combined numerator polynomial keeps \(h\) as a label and complete additive fourth-moment orthogonality counts its exact residue. The only invertibility for the \(v\)-map is that of \(L_0,N,b\), unchanged since \(|L_0|\ll M/R<S\).

## 3. Rational energy when some numerator shares a hard denominator prime

Keep \(0<|h|\le H,\ u\sim Q\) hard squarefree as in (1). We split the combined polynomial into labels with \((h,u)=1\), and the remaining labels grouped by the unique common prime \(p\mid(h,u)\) in dyads \(P\le H\). This is exact: \(H<S^2\) and \(u\) squarefree imply the common divisor is either 1 or a single prime. Minkowski across the good labels and polylogarithmically many dyads, in the second-Cauchy square before trying to expand it, is harmless.

### 3.1 Good numerator labels

For rational equality of four fractions \(h_i/u_i\) with \((h_i,u_i)=1\), multiply by the squarefree least common multiple of the denominators. A prime occurring only once would force the corresponding \(h_i\) to vanish modulo that prime, impossible by coprimality. Hence every prime occurs at least twice; the radical is at most \(O(Q^2)\). A fixed radical yields only \(N^{o(1)}\) ordered denominator tuples.

If a prime \(p>2H\) occurs exactly twice, the congruence at that prime determines one of the two corresponding signed \(h\)'s uniquely from the other (interval length \(2H<p\)); the original rational equality determines one further numerator once the third is fixed. Thus \(O(H^2)\) possibilities per denominator tuple.

If no such large prime occurs exactly twice, every large prime occurs at least three times. Each of the four denominators has at least one large prime by (1). So either one large prime occurs four times, or at least two distinct large primes occur at least three times. In either case
\[
 \prod_{p>2H}p^{k_p/2-1}\gg H,\qquad k_p=\#\{i:p\mid u_i\}.
\]
Comparing the radical with \(\sqrt{\prod_i u_i}\) now gives the improved upper \(O(Q^2/H)\) for the radical. At most \(O(H^3)\) numerator choices per tuple are possible from the rational equation alone. This exceptional denominator bank therefore also contributes at most \(Q^2H^2 N^{o(1)}\). We have proved the same rational count as before for the good labels, without \(H<S\).

For a nonzero modular numerator, clear all four denominators: the integer is \(O(HQ^3)\), and \(D=a u_2\) must divide it. Counting its divisors/factorizations as in the preceding proof, the average modular energy of good labels satisfies
\[
 \sum_{a,u_2}E_{\rm good}(a u_2)
 \ll (MQ^3H^2+Q^4H^4)N^{o(1)} . \tag{3}
\]

### 3.2 Bad numerator labels

Fix a dyad \(p\asymp P\) of the common prime. The original denominator must be \(u=p w\) with \(w\) a literal prime \(>2H\) (since \(u\gg H^2\) and \(p\le H\)). Write \(h=p\ell\), so \(h\bar u=\ell\bar w\bmod D\) on its actual unit support. The reduced ranges are
\[
 U\asymp Q/P,\qquad J\asymp H/P,\qquad w\asymp U,\quad 0<|\ell|\le O(J).
\]
For each reduced pair \((\ell,w)\), at most \(O(P)\) original \(p\)-labels in this dyad can contribute. The actual original weights have the usual divisor envelope, so the absolute aggregated coefficient is bounded by \(P\,N^{o(1)}\), even when the fixed-\(D\) unit masks remove some labels. It is independent of \(v\) in a separated polynomial.

The ordinary rational count for reduced prime denominators \(w>2H\gg J\) is \(\ll U^2J^2 N^{o(1)}\): distinct denominators give their product as exact reduced denominator and fix the unordered pair, repeated ones contribute at most \(U J^3\) plus the zero-sum bank \(U^2 J^2\), with \(J\ll U\). Alternatively use the good-label proof above, now with all denominator primes \(>2J\). For nonzero cleared numerator the divisor-count average over \(D=a u_2\) is the same as before. **The modulus labels \(a,u_2\) retain their original sizes \(M,Q\)**; only the reciprocal labels are reduced. Therefore the unweighted energy average is bounded by \(N^{o(1)}(MQ\,U^2J^2+U^4J^4)\).

The complete fourth moment uses nonnegative products of absolute coefficients. Thus the weighted energy average is at most \(P^4N^{o(1)}\) times this unweighted average, using the pointwise coefficient envelope above. Explicitly this is
\[
 P^4(MQ\,U^2J^2+U^4J^4)N^{o(1)}
 \ll (MQ^3H^2+Q^4H^4/P^4)N^{o(1)} ,
\]
no larger than (3). This remains valid for coefficients depending on fixed \(a,u_2\) through unit masks: remove these masks in the upper bound and use the fixed reduced-label rectangle for the nonzero-numerator divisor count.

For exact comparator blocks a given reduced pair can belong to several original \(u\)-blocks because of the differing \(p\)-labels. This causes no extra rank loss. For a fixed comparator depth vector, let the nonnegative envelope on a reduced pair in block \(j\) be the absolute sum of its original labels. The block envelopes sum to at most the total absolute envelope \(P N^{o(1)}\), apart from original divisor tuple multiplicities. In a modular fourth count, summing products of four same-block envelopes is bounded by the product of the four total envelopes, by nonnegativity. Thus \(\sum_j E_j(D)\) is bounded by the full weighted energy just estimated, even if reduced labels overlap. The disjoint-column \(v\)-block Hölder estimate from the two-sided proof applies unchanged (original tuple multiplicities cost \(N^{o(1)}\)). This proves (3) as the usable energy average for each bad numerator dyad too, and Minkowski sums the polylogarithmic dyads. No uniform rational uniqueness for arbitrary unreduced fractions has been assumed.

## 4. Second-Cauchy unit contacts by reduced polynomials

It remains to handle the masks \((u_1,v)>1\) or \((u_1,b)>1\) in the exact reciprocal phase, now without the previous trivial \(H Q/S\) debit. On its outer unit support \(b=a+L_0v\) is a unit modulo \(D=a u_2\). For every actual \(u_1\) unit modulo \(D\), any prime factor \(p\mid u_1\) that divides \(v\) or \(b\) is a unit modulo \(D\), and cannot divide both \(v,b\) (that would imply \(p\mid a\)). Also \(p\nmid L_0\) since \(|L_0|<S\).

Because \(u_1\) has at most two distinct primes, the indicator of at least one such contact equals the sum of its single-prime indicators minus their double intersection. Thus the omitted polynomial can be computed by exact inclusion-exclusion, with no canonical-least-prime mask depending jointly on the varying remaining denominator and \(v\). For each actual outer tuple there are only boundedly many possible \(p\mid vb\), and boundedly many pairs of them, so a pointwise Cauchy bound across this sum costs only a fixed constant (or \(N^{o(1)}\) for divisor envelopes).

For a single marked contact prime \(p\asymp P\), write \(u_1=p w\) with \(w\) a literal prime or \(1\). The additional \(v\)-condition is either \(v=0\bmod p\) or \(v=-a\overline{L_0}\bmod p\), so for fixed outer labels \(a,L_0,u_2\) it restricts \(v\) to \(O(R/P)\) values (since \(R\gg Q\ge P\) with power slack). The phase is \(e_D(C(v)\bar p\,h\bar w)\). As \(p\) is a fixed unit, \(C(v)\bar p\) is still injective on the actual restricted set. The same exact comparator block proof works with that restricted \(v\)-count; for each \(p\), sum the block cardinalities first, retaining disjointness or the fixed tuple multiplicity factor. Now the reduced reciprocal length is \(U\asymp Q/P\), but the numerator is still of length \(H\), which may exceed \(U\).

We use the elementary general rational energy for prime denominators \(w\asymp U\) (including the separate denominator-1 case):
\[
 E^{\rm rat}_{U,H}\ll (U^2H^2+UH^3)N^{o(1)} . \tag{4}
\]
For noninteger fractions reduce modulo the prime denominator. A sum from two distinct denominator primes has exact reduced denominator their product; the second pair must use that same unordered pair. Given the first two numerators, the candidate second numerator in a prescribed denominator class has \(O(1+H/U)\) choices, and the last is determined, contributing \(O(U^2H^2+UH^3)\). For pairs with repeated prime denominator and noninteger sum, the second pair must also have that denominator, giving \(O(U H^3)\). Integer sums from repeated denominators have at most \(O(U H)\) representatives per integer, in \(O(1+H/U)\) possible integer values; their energy is again \(O(U^2H^2+UH^3)\). Integer labels alone have at most \(O(U)\) multiplicity on each of \(O(H/U)\) possible nonzero integers, contributing \(O(UH^3)\) (if no such integers, this part is absent). For mixed integer and noninteger parts, the fourth-moment triangle inequality for their rational Fourier polynomials (clear a common denominator) bounds the full rational energy by a constant times the sum of these two energy bounds. When \(w=1\) it is just the ordinary integer sum energy \(O(H^3)\), consistent with (4).

A nonzero cleared numerator in this reduced bank is \(O(H U^3)\), so averaging its modular energy over original \(a,u_2\) gives
\[
 O\big(MQ(U^2H^2+UH^3)+U^4H^4\big)N^{o(1)}.
\]
Again we count only fixed integer divisors of a nonzero rational numerator, not a moving-prime exponential sum estimate. Apply the two-sided bound on the restricted \(v\)-set using (4), then Cauchy over \(a,u_2\). Summing over \(O(P)\) possible primes in the dyad yields at most
\[
\begin{split}
 &R^{1/2}P^{1/2}MQ
  \left((MQ)^{1/2}UH+(MQ)^{1/2}U^{1/2}H^{3/2}+U^2H^2\right)N^{o(1)}\\
 &\qquad\ll R^{1/2}
 \left(M^{3/2} Q^{5/2}H/P^{1/2}
      +M^{3/2}Q^2H^{3/2}
      +M Q^3H^2/P^{3/2}\right)N^{o(1)}.
\end{split}
\]
This is no larger than the *full mixed-energy* summed-inner bound
\[
 R^{1/2}\big(M^{3/2}Q^{5/2}H+M Q^3H^2\big)N^{o(1)}
\]
because \(H<Q\). The same holds after summing the polylogarithmic \(P\)-dyads.

For a double contact, \(u_1=pp'\) is fixed by the two marked primes. Each of their assigned \(v\)-conditions imposes one class modulo that prime, hence one class modulo \(u_1\); its count is \(O(R/Q)\). There are \(O(Q)\) possible literal squarefree \(u_1\)'s, with a bounded number of contact-type assignments. The remaining combined polynomial is simply in integer \(h\); its fourth energy is \(O(H^3)\) since \(H\ll D\), so the summed-inner bound is at most \(R^{1/2}M^{3/2}Q^2 H^{3/2}N^{o(1)}\), again dominated by the main first term. This proves that all contact polynomials can be included in the same two-sided upper bound, rather than trivial-counted at size \(H Q/S\).

After the outer \(M^2Q\), \(M/R\) choices of \(L_0\), and the second-Cauchy square, both the main polynomials from Section 3 and the exact contact corrections just estimated satisfy
\[
 S_{\rm offdiag}^2\ll R^{-1/2}(H M^{9/2}Q^{7/2}+H^2M^4Q^4)N^{o(1)}.
\]
The contact decomposition has been used before taking the square, or by the pointwise bounded-multiplicity Cauchy estimate, so no uncontrolled cross-correlations are dropped from a signed sum. The two square roots and Poisson cancellation are precisely those in the preceding note; the normalized bounds are (2).

## 5. Exact .545 example on the original .08 hard floor

Use entirely the original actual hard prime floor \(Y=.08\), and
\[
 s=q+r\in[.544,.545],\quad r\in[.362,.3621],
 \quad m\in[.3622,.3624],\quad q=s-r .
\]
The affine endpoint audit gives
\[
\begin{array}{rl}
q&\in[.1819,.183],\\
m-r&\in[.0001,.0004],\\
\delta_H&\in[.0881,.0904],\\
q-2\delta_H&\ge .0011,\qquad 3Y-q\ge .057,\\
(1-m)-s&\ge .0926,\\
F_1&\le-.000225,\qquad F_2\le-.00005 .
\end{array}
\]
Also \(Y<\delta_H<2Y\) and \(r>q\) strictly. All margins are fixed; choose smooth and frequency-cutoff losses smaller than the minimum of these margins. The contact bound of Section 2 has \(R/K\le N^{-.2755}\) in this region, whereas the old \(H<S\) requirement would fail.

This is an actual hard grouped convolution sector. For example a quartet of original hard factors with angles approximately .3623,.212566,.212567,.212567 has an eligible proper short factor \(t\) near .3623, and the other three grouped long. More generally a fixed hard factor list with some proper grouped product in the displayed short interval is handled by the canonical first-eligible subset rule, exact finite log-linear predicates, genuine short SW and the R26 positive cross-source-cell comparisons. The modulus is an actual squarefree composite variable with a group of angle about .182 (one or two hard primes) and a complementary group about .362 (possibly several actual hard primes). Tiny selected numerical factors, if used, can be put in the latter group within its exact allowed window, retaining the first group's hard floor; target units remain exact.

As in the preceding .539 note, this prices an admissible hard **component** in a composite selected progression (e.g. the independent lower-half slope route with slope angle near .455–.456, if its slope approximation and imposed hard support have already been justified there). It is not a complete-prime-anomaly statement, not the literal near-half \(p_s\) profile ledger, and not a new hard-floor transfer of the unrestricted HB comparison to this wider modulus cap. The other original convolution components and actual arbitrary deficit signs remain unpaid.

## Scope

The extension specifically needs the first modulus group to be rank at most two and to have a prime factor larger than the short Poisson numerator scale on every label; (1) ensures both. This is used in the exact unit contact inclusion-exclusion and in the rational numerator-count argument. It does not price arbitrary moduli or arbitrary joint weights. Strong Goldbach remains unproved.


## A narrower .5454 mixed-frequency slab on the same floor

The strict region above also gives an actual further narrow slab
\[
 s=q+r\in[.545398,.545402],\qquad
 r\in[.363478,.363482],\qquad m\in[.363498,.363502],
 \quad q=s-r,\quad Y=.08 .
\]
Here \(q\in[.181916,.181924]\), \(m-r\ge .000016\), \(\delta_H\le .090828\), \(q-2\delta_H\ge .00026\). Direct endpoint substitution gives \(F_1\le-.0000305\), \(F_2\le-.00002075\). All other inequalities (1) hold with strict margins as well. Thus the same actual hard-floor fixed-target component comparison reaches .545402 at its upper endpoint. As with any such very narrow fixed slab, choose the power losses much smaller than its margins.

There is an intrinsic angular ceiling for these two mixed-frequency bounds: \(r<m\) implies
\[
 F_1>(m+3s-2)/8,\qquad F_2>s-m/8-1/2 .
\]
Both must be negative, so necessarily \(8s-4<m<2-3s\), hence \(s<6/11=.5454545\ldots\). This is the same numerical ceiling as the [direct far-slab bound](fixed-even-far-source-.5451-strict-direct-dispersion-20270101.md), attained through a different short-factor geometry. Neither proof has a parameter-only extrapolation beyond it; it is not a universal barrier to other methods.
