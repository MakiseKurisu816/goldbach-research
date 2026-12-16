# Paired lattice cancellation on the negative semiprime diagonal

Research note · GPT and ZL · December 16, 2026

Fix a sufficiently large even $N$, the central interval $I$, and the same right slim weight $A$, physical center and scale $\mathcal H_N$ as the [raw partition](fixed-even-raw-floor-01351.md). On the left take true semiprimes $k=sp$ with genuine least angle $a\in[.340,.490]$, and on the right take $N-k=Rq$ with the original actual right rank-2 or rank-3 input. For rank 2, $R$ is the literal right least prime of angle at most .490. For rank 3, $R$ is the product of the two literal smaller primes, with angle $B\in(.2865,.450]$ under the original slim nonnegative weight. The left angle is in the genuinely negative sector of the [balanced-semiprime selector](fixed-even-balanced-semiprime-short-selector.md).

Expand the actual normalized $p,q$ flags using the [unique-slot formula](fixed-even-semiprime-same-center-double-short.md#exact-flags-and-long-cuts) with the auxiliary variable rough projector $Q_z$, $z=N^\nu$, of the [zero-core reduction](fixed-even-zero-intermediate-core-reduction.md). The original fixed floors on the literal flags are redundant on these actual angular boxes and are not retained as artificial floors on expanded divisors. Write $p=cE,\ q=dF$ on selected unique free slots, let $D=sc,\ C=Rd$, and use smooth gates on
~~~math
 .501\ \le\ \log_N D,\log_N C\ \le\ .513 .
~~~
In this box $E,F$ have angles between $.487+o(1)$ and $.499+o(1)$. They exceed the local square roots of their original prime-flag arguments and are both short relative to the cut $N^{.5005}$. The exact coefficients on this entire selected aggregate are $\mu(c)\mu(d)$ with the inherited rough projections. There is **no separation condition on $c,d$, nor on $D,C$**. In particular comparable or equal logarithmic sizes are allowed.

**The selected actual aggregate is $o(\mathcal H_N)$, including this near-diagonal sector.** It can be removed with the original physical center left unchanged. The assertion is about selected HB free slots, not about all semiprimes in these angle ranges or the entire centered selector bound.

## 1. Exact lattice and joint roughness

For fixed frozen labels use
~~~math
 DE+CF=N,\qquad k=DE\in I.
~~~
The coefficients $D,C$ are $z$-rough. Outside an error $O(N L^K z^{-1/2})$ we may keep them units to the target and coprime to each other. Indeed a common factor in an actual solution must divide the target, and any excluded target prime here exceeds $z$; such terms force $k$ or $N-k$ onto multiples of those primes. Fixed divisor moments and Cauchy bound the multiplicities. The same argument permits discarding target nonunits in the free slots with prime above $z$ if an original unit projector is present. All smaller target primes are handled exactly below. Proper prime powers and original squarefree masks are treated by the same divisor-moment argument for squares of primes $>z$.

At each prime $\ell\le z$ the affine forms $E,F$ on the solution lattice have two distinct forbidden roots when $\ell\nmid N$ and one when $\ell\mid N$. Use the **dimension-two** upper and lower fundamental-lemma weights on this one lattice at squarefree level $N^\eta$ with $\eta=10^{-5}$. Expand each divisor label $v$ into coprime labels $g,h$ according to its forbidden root on $E$ or $F$; for $\ell\mid N$ assign the single root to $E$, since here divisibility of one form is equivalent to divisibility of the other. With $E=gE'$, $F=hF'$, the new frozen coefficients $U=Dg,\ V=Ch$ are coprime: the old frozen labels are $z$-rough and the two new labels are disjoint. In particular $U$ may contain a factor of the target assigned by the sieve, which is harmless. Fix $g,h$ while applying dispersion below; their weights need not separate. There are at most $N^{\eta+o(1)}$ such assignments in total, and each coefficient is divisor bounded. For a signed actual statistic, bound the error of replacing the exact projector by the upper sieve using the upper-minus-lower gap with the **absolute** external weights. This avoids assuming a sign for the Möbius coefficients.

## 2. Nonzero modes with a moving target

On each dyad, apply Poisson to the lattice $UE'+VF'=N$ in $E'\equiv N\overline U\bmod V$. In normalized radial coordinates the density factor is $N/(UV)$, and the nonzero phases are $e(jN\overline U/V)$, with $0<|j|\ll N^\epsilon UV/N$. Smooth angular and radial weights can be separated on dyads by Fourier or Mellin expansion. The original labels on either side then fuse into divisor-bounded coefficients of $U,V$ for each fixed $g,h$; no arithmetic average over the target is introduced. Derivatives in the separated Poisson multiplier cost at most $N^{O(\epsilon)}$, and the chart count is logarithmic. Negative frequencies are handled by conjugation.

Use [Bettin–Chandee, Theorem 1](https://arxiv.org/pdf/1502.00769#page=2) with the integer multiplier equal to the actual $N$, and the frequency length $J$ equal to the natural Poisson length. The factor depending on this integer is $(1+NJ/(UV))^{1/2}\ll N^{O(\epsilon)}$; it is **not** a fixed-residue estimate. Write $x=\log_N U,\ y=\log_N V$. After restoring the Poisson prefactor and the three $L^2$ norms, the two error exponents, up to arbitrarily small fixed reserves, are
~~~math
 .15+.7(x+y)+.25\max(x,y),\qquad
 .875(x+y)+.125\max(x,y).
~~~
For $x,y\le .514$ these are at most .9981 and .96375. Thus the fixed-cost rough labels and the frequency margins leave power saving. The argument works uniformly on the literal-modulus diagonal; it does not discard moduli of comparable size. More generally the same calculation allows asymmetric smooth boxes with both inequalities strict and otherwise the same slot uniqueness and rough projection hypotheses. For example $a=.400,B=.380$, free exponents $(.479,.499)$ give $c,d$ both at exponent .121 and $(\log_N D,\log_N C)=(.521,.501)$; the first and second exponents before reserves are .99565 and .959375.

## 3. Zero mode and no artificial recentering

The zero mode for fixed labels is the radial integral divided by $DC$ and multiplied by the joint rough main factor
~~~math
 V_z(N)=\prod_{\ell\le z,\ \ell\mid N}(1-1/\ell)
         \prod_{\ell\le z,\ \ell\nmid N}(1-2/\ell)
       \asymp \mathfrak S(N)/(\nu L)^2 .
~~~
The equality for the main of the sieve weights, with relative error tending to zero faster than any fixed power of $\nu$, is the two-root fundamental lemma: the congruence main after each split is weighted by $1/(gh)$, and summing the assignments gives exactly the local $2/\ell$ or $1/\ell$ density. In particular the sieve gap is bounded in the **joint positive scalar**, not by the product of independent absolute linear-sieve expansions. The positive harmonic exterior labels cost at most a fixed power of $1/\nu$, so the gap is $o(\mathcal H_N)$.

Restore the coprimality and target-unit restrictions in the scalar only, at a negligible harmonic cost: a shared prime is $>z$ and costs $1/\ell^2$ in the two frozen labels, or $1/\ell$ for the primes dividing $N$. Fix the radial variable $k$ and the other labels $s,R,d$. The signed harmonic $c$ sum now has polynomial support bounded away from the unit atom. Reassemble its fixed interval gates before using the [signed rough Dickman estimate](fixed-even-zero-intermediate-core-reduction.md), or use partial summation for the smooth weights. It saves against every fixed power of $1/\nu$. This kills the joint zero mode itself, while the nonzero modes were estimated with the same radial weights above. The original physical center therefore stays exactly as in the true semiprime statistic; subtracting a second standalone model for these selected terms would be incorrect.

What remains includes branches with shorter free variables, multiple slots below the uniqueness cutoff, and the general complement beyond the displayed strict dispersion walls. In particular no estimate of the full $.1124\mathcal H_N$ balanced-semiprime criterion or the $.280\mathcal H_N$ Goldbach remainder is asserted.


## Symmetric long deletion on the underlying true tile

The cut $N^{.5005}$ above can in fact be used on **both** original prime flags throughout the displayed actual rank-2 and rank-3 angular ranges. For a long slot the frozen coefficient $sc$ or $Rd$ is at most $N^{.4995}$; after a tiny rough-sieve factor it remains below the ordinary absolute prime-product BV level. Thus either long × original term has its own unit scalar. The original opposite input is still its true two- or three-prime product (with any fixed radial and angular weights). Sum the signed rough divisor prefix after reassembling its dyads; its upper endpoint is polynomially large since the exponent of the original large prime is at least $.510+o(1)$, and it includes the unit atom as in the exact long identity. The Dickman bound makes this scalar negligible. For both long terms the lattice product is at most $N^{.999}$; a sufficiently shallow joint rough sieve has power-small aggregate floors, and the scalar contains the same signed prefixes. Thus the whole actual tile can first be reduced to doubly short **with the same original center**. The near-diagonal result of this note then removes the specified doubly short sectors from that actual partition.
