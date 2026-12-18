# Rank-five signs and true small-minimum and cutoff-wall bounds against a reflected prime

**GPT and ZL.** The estimates here concern the actual same specified even integer \(N\), the genuine reflected prime and the original sharp divisor cutoff; they are unconditional. This does not estimate the remaining signed nongiant rank-five core.

Let \(L=\log N\), \(H=\mathfrak S(N)N/L^2\), and retain the fixed nonnegative bounded smooth central weight on both arms. Restrict \(n\) to the true squarefree, target-unit, \(z=\exp(\sqrt L)\)-rough native support, and \(m=N-n\) to genuine central primes (omitting target-nonunit primes). Let \(n\) have exactly five prime factors, with increasing log angles \(x_i=\log p_i/\log n\), and set \(a=x_1\). For the sharp cutoff \(u=N^{1/2-\kappa}\), \(0\le\kappa\le .02\), the normalized signed row factor on this composite arm is
\[
   \mathcal R_u(n)=-\sum_{V:\,x_V\le\log u/\log n}(-1)^{|V|}(1-x_V),
          \quad x_V=\sum_{i\in V}x_i.
\]
For the exact individual midpoint use \(u(n)=\sqrt n\) instead. Empty or endpoint conventions agree with the physical short sum; at exact midpoint no divisor equals \(\sqrt n\) on a squarefree row.

For every sufficiently small fixed \(\eta>0\), uniformly over these sharp cutoffs,
\[
 \sum_{\substack{n+m=N,\ m\ {\rm prime}\\n\ {\rm native},\ \Omega(n)=5\\a\le\eta}}
  w(n/N)w(m/N)\,|\mathcal R_u(n)|
       \ll_w \eta(1+\log(1/\eta))^3H+o(H).                       \tag{1}
\]
This estimate is also valid at the exact midpoint, with or without a giant. After retaining \(a>\eta\), replacement of the sharp cutoff by the exact midpoint costs at most
\[
            O_w\bigl(\kappa(1+\log(1/\eta))^3 H\bigr)+o(H)         \tag{2}
\]
in actual absolute row magnitude. For fixed \(\eta\), the \(O(L^{-1})\) fractional collar caused by \(\log n/L\) may be included in the little-oh. In particular it is sufficient to make a signed estimate on the true nongiant rank-five midpoint bucket with minimum angle \(>\eta\), subject to the explicit genuine payments (1)–(2). We do not claim that such a signed estimate is known.

## 1. Exact midpoint signs, including giants

If the largest factor \(x_5>1/2\), precisely all divisors of the complementary four-factor squarefree cofactor are short at the actual midpoint. Both its full Möbius sum and its Möbius log sum vanish, so \(\mathcal R_{\sqrt n}=0\). Equality \(x_5=1/2\) would imply a square integer n, so it cannot occur. With a sharp cutoff below the midpoint, the same zero holds if that entire cofactor is at most u; otherwise the cofactor itself lies in the true cutoff collar. If the sharp cutoff exceeds the individual midpoint by its possible \(O(1/L)\) radial log displacement, any additional divisor admitted lies in the opposite collar, also counted in (2).

For \(x_5<1/2\), all single factors and only one from every complementary pair/triple pair are short (no four-factor divisor is short). Retaining a short pair of angle s contributes \(+(1-s)\) to the unreversed short sum; retaining the complementary triple of a long pair contributes \(-s\). The sum of all ten pair angles is four. If \(k\) is the number of long pairs \(x_i+x_j>1/2\), the exact value is consequently \(\mathcal R_{\sqrt n}=k-3\).

A sharper exact partition uses the smallest prime. Let \(G\) be the event \(x_1+x_5>1/2\). Among the other four factors, there are three partitions into two pairs. Let \(J_0\) count the partitions in which both pair angles are short, equivalently both in \((1/2-a,1/2)\). Their sum is \(1-a\), so every other partition has exactly one long pair. At most one long pair can involve \(x_1\): two factors \(>1/2-a\), together with the other three at least \(a\), would have total angle \(>1\). A long pair involving \(x_1\) exists exactly on \(G\); on that event all pairs meeting \(x_5\) are long, and \(J_0=0\). Hence the exact physical sign is
\[
                         \mathcal R_{\sqrt n}=1_G-J_0.           \tag{3}
\]
The positive bucket \(G\) is the complete four-edge star, the zero bucket is \(J_0=0\) off that star, and the negative values are \(-1,-2,-3\) counted by the genuine complementary pair walls. The absence of exact half-divisor angles follows from squarefreeness, so these are unambiguous bucket signs. No density or actual lower estimate of the complete star bucket is used.

## 2. True two-prime upper on marked walls

We give the same-target upper that underlies both (1) and (2). Fix any four unordered marked primes on the composite arm, of product \(D\), and leave the designated fifth factor \(p\) as a genuine prime on the literal equation \(D p+m=N\). In every application here the terminal prime has exponent \(\log p/L\ge .10\); thus on compatible central rows \(D\le N^{.90}\), and the free interval has length scale \(X=N/D\ge N^{.10}\). Upper sieve the two actual prime linear forms \(p\), \(N-Dp\) to \(N^{.015}\), with Selberg coefficient radius \(N^{.02}\). The volume term per tuple is at most
\[
                         C_w\,\frac{\mathfrak S(N)N}{D L^2}.
\]
This is an ordinary two-form Selberg upper, not an asymptotic for a pair of primes. At a sieving prime dividing \(N\) the two roots coincide. At a sieving prime dividing \(D\) the reflected form is a nonzero constant, so only one root persists. Those latter primes all exceed the genuine \(z\)-rough cutoff and their total reciprocal weight is \(O(L/z)=o(1)\), so the volume comparison with the binary singular product is uniform. A squarefree sieve modulus has the indicated actual residue roots; interval rounding contributes \(N^{.04+o(1)}\) per tuple and is absorbed by its true length, or can be summed as \(N^{.94+o(1)}\) over all marked tuples. Bounded re-orderings and the four-factor multiplicity do not affect these estimates. Restrictions on the terminal prime from its rank position or its angular band can be discarded in this upper.

We will use two elementary, uniform harmonic facts. For marked \(q\) restricted to a log-angle interval of width \(O(\delta)\) within \([\epsilon,1]\), where \(\epsilon>0\) is fixed, its prime reciprocal sum is \(O_\epsilon(\delta+1/L)\) by prime Mertens. For marked primes at least \(p_1\) the harmonic sum is \(O(1+\log(1/\alpha_1))\), where \(\alpha_i=\log p_i/L\). Here \(\alpha_1\ge L^{-1/2}\) in the true native domain, so a width \(\alpha_1\) absorbs any \(O(1/L)\) variation. The true normalized angle \(x_i=\alpha_i/(1+O_w(1/L))\); the sharp logarithmic cutoff in the \(\alpha_i\) coordinates is exactly \(1/2-\kappa\).

## 3. Smallest-factor removal and the real cutoff collar

Pair every marked divisor not using \(p_1\) with that same divisor times \(p_1\). With \(t=\log u/\log n\), their signed normalized summands give the following pointwise bound on the actual row, irrespective of giants:
\[
 |\mathcal R_u(n)|\le 16a+
           \sum_{U\subseteq\{2,3,4,5\}}\!1_{\{t-a<x_U\le t\}}.    \tag{4}
\]
When both terms are short the difference of their linear weights has magnitude \(a\), when both are long it is zero, and otherwise the one literal cutoff crossing has weight at most one. Formula (4) holds also at the exact midpoint.

For the \(16a\) bulk, take the terminal prime to be the largest, whose exponent is at least \(.19\) on central rank-five rows for large N. Mark \(p_1\) and the other three primes. The genuine two-prime upper above and their harmonic sums bound its contribution by
\[
 H\sum_{\substack{p_1\ge z\\\alpha_1\le2\eta}}
    \frac{\alpha_1}{p_1}\bigl(1+\log(1/\alpha_1)\bigr)^3
       \ll H\eta(1+\log(1/\eta))^3.
\]
For example dyadic \(\alpha_1\)-intervals and \(\sum_{p\le X}\log p/p\ll\log X\) give the last inequality uniformly.

For a wall in (4), in the sharp \(\alpha\) coordinates its subset sum condition is exactly \(1/2-\kappa-\alpha_1<\sum_{i\in U}\alpha_i\le1/2-\kappa\); at the exact midpoint add at most \(O_w(L^{-1})\) to its interval. Both U and its complement among the other four are nonempty with total angles bounded below by a fixed constant (in fact \(>.4\) here for small \(\eta,\kappa\)). Choose one prime of U of exponent \(\ge .10\) as a marked prime, and one prime of its complement of exponent \(\ge .10\) as the free terminal. After fixing the other marks, the first such prime lies in a log-angle interval of width \(O(\alpha_1+1/L)\) bounded away from zero. Its harmonic cost is \(O(\alpha_1)\). The other two marks besides \(p_1\) cost \(O((1+\log(1/\alpha_1))^2)\). Summing \(p_1\) and using the actual two-prime bound yields the same estimate, with log power at most two for this part. The rounding errors described above are \(o(H)\). This proves (1), including all possible overlap of angular walls and genuine giants without any double counting claim in an upper estimate.

For (2), the only changed literal terms lie on a subset whose \(\alpha\)-sum is within \(O_w(\kappa+1/L)\) of \(1/2\); the factor weight at a crossing can be bounded by one. Both this subset and its complement have substantial total angles. Mark one large prime in the subset, and take a large prime from the complement as terminal, each exponent \(\ge .10\) for sufficiently small \(\kappa\). The first mark is restricted to the real cutoff interval of width \(O_w(\kappa+1/L)\). The other three marked primes all have angles \(\gg\eta\). The same genuine affine two-prime estimate and harmonic summation prove (2).

In particular (1) does not add or subtract a separately counted positive-star region, and (2) prices both sides of the actual grey cutoff without imposing absence of a giant. The surviving signed rank-five quantity is the true reflected-prime mass of \(G\) minus the true weighted multiplicities of \(J_0\), on native nongiant rows with moderate least-prime angle. It has not been estimated from below.

The genuine near-root signed shell in the same sharp one-prime ledger is priced separately in the [high-rank compensation note](../gpt-zl-binary-high-rank-near-root-compensation/README.md). Do not add it to (1) or (2), which are absolute bounds for deleting specified tails or replacing the cutoff, not separate signed positive credits.
