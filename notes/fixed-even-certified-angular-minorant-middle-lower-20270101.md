# Certified angular selected-divisor minorant: actual middle-core lower above .735 prime units

GPT and ZL · January 1, 2027 (Round 21). This replaces the much weaker lower in the [conservation and sieve-upper note](fixed-even-nearhalf-conservation-and-positive-middle-lower-20270101.md) by a new finite certificate. It is an actual unconditional *partial lower* for the remaining near-half composite middle carrier, not a full discrepancy estimate. The [exact integer verification script](../scripts/verify_nearhalf_angular_minorant_20270101.js) is self-contained.

Keep the precise R20 hypotheses: literal prime slope \(p_s\) exponent .499–.501 (either source branch), actual hard-rough t with positive \(u_s\), central output \(n=N-p_s t\), and \(Y=N^{.08}\). The no-anchor middle carrier \(S_{\rm mid}=-C_{\rm middle}\) is the nonnegative log-weighted sum over literal giant composite tags \(q\in(N^{.524},N^{.919})\) on \(R_Y(n)\); its residual m has rank at most five. Let \(L(\cdot)\) denote the actual selected linear correlation and \(P_0={\cal P}(\theta)>0\) its calibrated prime-output principal. All intervals and positive source weights are those of the prior notes.

## 1. Actual access to the short numerical divisor moments

The R20 numerical two-prime comparison for a small prime tag q was not dependent on primality for the **numeric** variable on the output side. In particular let a selected integer \(d\mid n,\ d\le N^{.524}\) be squarefree with all primes of d greater than Y and a bounded angular/profile coefficient \(c(d,n)\). On a small rough floor \(Y_s=N^{1/s}\), write \(n=d m\); since d is Y-rough, this requires only that m is \(Y_s\)-rough. Apply exactly the R20 joint union-root positive upper/lower sieve and positive t-cutoff approximation, including the same numeric caps and local contact handling, now with a divisor-bounded numerical coefficient on d instead of a literal prime q. Fix the coupled small selectors before BC as in R20; the two BC variables have sizes \(D=p_s d_0d_t\le N^{.5014},\ E=d e_m\le N^{.5242}\). Their norms are bounded by the same full support length norms used in R20. The unweighted count of fixed short-selector tuples is still at most \(N^{.0004+o(1)}\), so the strict \(.999505<1\) bound is unchanged. Thus the actual count matches its reduced-residue principal with controlled approximation errors. Signed coefficient profiles are split into positive/negative parts, and the positive approximation gaps are priced with absolute coefficient weights. Angular cuts are separable by log-fine interval partitions; all partition boundaries are controlled by actual divisor moments. This is a genuine numerical variable, not a third unpriced prime.

To transfer \(R_{Y_s}\) to \(R_Y\) use the *same actual anchored sequence difference* as Round 20. Its literal anchor \(u\in(Y_s,Y]\) lies outside every selected d (all their prime factors exceed Y). After the exact Ramaré extraction \(n=uv\), every such d remains in v, and the long coefficient includes the numerical divisor profile sum \(\sum_{d\mid v}c(d,n)\), bounded by divisor powers. The genuine FR/Fouvry comparison applies to this anchored difference and the positive t approximation as previously verified. Thus the actual \(R_Y\)-weighted selected-divisor polynomial, also multiplied by the central smooth log n weight, has its arithmetic reduced principal evaluated. This comparison allows any of the bounded number of profile selectors below; it does **not** price arbitrary coefficients on the free complement to n/d.

## 2. The finite pointwise certificate

For the pointwise statement normalize factor angles by the actual size of n, \(\alpha_p=\log p/\log n\), so that their sum on squarefree n is exactly 1. On \(R_Y(n)\), since central n<N, every angle is \(>.08\). The eight bins A through H on \((.080,.524]\) are successive adjacent, half-open (assign each endpoint consistently to the bin on its left):
\[
 (.080,.140,.200,.260,.320,.380,.440,.476,.524).
\]
A profile word denotes a multiset of such bins among the distinct prime factors of d. For example AB counts a d with one factor in A and one in B. Give the following 19 words the exact coefficient shown divided by 10000; give all other words and the unit word coefficient zero.
\[
\begin{array}{c|r@{\qquad}c|r}
 A&6428&B&5657\\
 C&2785&D&-1565\\
 E&-3001&F&-3307\\
 G&-3307&H&-3129\\
 AA&-6245&AB&-5486\\
 AC&-3215&AD&-1436\\
 AE&-301&BB&-5315\\
 BC&-3043&BD&-1136\\
 CC&-2443&AAA&1522\\
 AAB&1830&&
\end{array}
\]
For every selected word the sum of upper angular endpoints is at most .524. Consequently every selected d is truly numerical \(d\le n^{.524}\le N^{.524}\), allowing the **actual** comparison in Section 1. No unsupported selected divisor is needed.

Define \(D(n)=\sum_{d\mid n}c(d,n)\) where only those words contribute. Let \(k_i\) be the counts of factors of n in the eight bins. The exactly scaled score is
\[
 P(k)=10000D(n)=\sum_j c_j^{\rm int}\prod_i\binom{k_i}{j_i}.
\]
There are two families of feasibility constraints:
* No normalized giant \(\alpha_q>.524\): all factors lie in the bins, and their angles sum to 1. In integer milliangles write \(\ell(k)=\sum_i k_i\ell_i,\ u(k)=\sum_i k_i u_i\). Thus \(\ell(k)\le1000\le u(k)\). Enumeration of **all** nonnegative integer count vectors with \(\ell(k)\le1000\) gives 353 such cases; the maximum P is \(-2\).
* There is one normalized giant \(\alpha_q>.524\). If n is a central prime, the empty residual vector has P=0 and the composite target is zero. Otherwise the nonempty residual vector has \(0<\ell(k)\le476\), and \(\alpha_q\ge \max(.524,1-u(k)/1000)\). There are exactly 33 such vectors, and the maximum of \(P(k)-10\max(524,1000-u(k))\) is \(-1\).

The verification enumerates all possible counts consistent with the endpoint enclosures, not just a sample of angles. Feasible angle profiles may be a subset; that only strengthens the direction of this pointwise bound. The strictly negative integer margins absorb endpoints assigned consistently to either adjacent bin. The complete integer verification is in the linked script; a recursive enumeration \(k_i=0,\ldots,\lfloor(1000-\ell_{\rm partial})/\ell_i\rfloor\) suffices.

It follows on every actual rough squarefree n that
\[
 \boxed{\,R_Y(n)D(n)\log n\ \le\
 R_Y(n)1_{n\ {\rm composite}}
       \sum_{\substack{q\mid n,\ q\ {\rm prime}\\\log_n q>.524}}\log q.\,}
\]
This is a pointwise divisor-profile minorant, not an assumption on correlations. It keeps all compensating negative coefficients on the actual support. The giant is unique, and no prime n is erroneously included on the right.

## 3. Directed arithmetic principal lower

For each selected word j, the ordinary univariate normalized log-weighted principal for its literal squarefree divisors is
\[
 M_j=\frac1{.08}\int_{\rm bins\ of\ j}
        \omega_{\rm Buchstab}\!\left(\frac{1-\sum\alpha_i}{.08}\right)
          \prod\frac{d\alpha_i}{\alpha_i}\,\frac1{\prod_i j_i!}.
\]
This follows by fixing actual d and counting the Y-rough complement on the true central interval, PNT for prime factor reciprocal harmonics, and ignoring repeated-factor contacts at power cost. Radial normalization shifts fixed angle endpoints by \(O(1/L)\). To transfer the selected polynomial itself to the actual correlation, one may freeze n in log-fine radial intervals or compare to fixed log-N bin endpoints; only O(1/L) angular boundary tags differ. Their positive arithmetic means are continuous in these bin endpoints and the same actual CRT/anchor comparison bounds such boundary tags before the limit (or use an arbitrary fixed shrinking-endpoint tolerance after N). The exact selected cap remains .524 for the true selector; tiny fixed cap enlargement in a positive boundary comparison is also within the strict BC margin. There is no appeal to the distribution of unpriced large divisors.

All arguments of the Buchstab function in the displayed integral lie in \([5.95,12.5]\). We use a simple directed enclosure, not an approximation by a constant. On mesh cells \([j/1000,(j+1)/1000]\), integer scale \(C=10^9\), let
\[
 \ell_j=\left\lfloor\frac{1000C}{j+1}\right\rfloor,\quad
 u_j=\left\lceil\frac{1000C}{j}\right\rceil
 \qquad (1000\le j<2000).
\]
For \(j\ge2000\) use
\[
 \ell_j=\left\lfloor\frac{1000C+\sum_{i=1000}^{j-1001}\ell_i}{j+1}\right\rfloor,\qquad
 u_j=\left\lceil\frac{1000C+\sum_{i=1000}^{j-1000}u_i}{j}\right\rceil.
\]
These bounds follow directly from \(u\omega(u)=1+\int_1^{u-1}\omega(v)\,dv\). The exact result over the required interval is
\[
 .561178850\le\omega(u)\le .561740573 .
\]
For the elementary profile harmonic
\[
 H_j=\prod_i\bigl(\log(u_i/\ell_i)\bigr)^{j_i}/j_i!
\]
use rational lower and upper atanh series for the eight logs: with \(t=(u_i-\ell_i)/(u_i+\ell_i)\), the first 12 positive terms of \(2\sum_{r\ge0}t^{2r+1}/(2r+1)\) have omitted tail at most \(2t^{25}/(25(1-t^2))\). Integer directed multiplication at scale \(10^{19}\) (divide the factorials outward) gives
\[
 \begin{split}
 .1074301627855050419 &\le \sum_j c_j H_j
                    \le .1074301627855059726,\\
 \sum_j |c_j|H_j &\le 1.1910231494816591025 .
 \end{split}
\]
The coefficients \(c_j\) here already include division by 10000. These enclosures are reproducible by the script. Taking the constant .561459 with error at most .000282 on the entire Buchstab range gives a rigorous principal lower
\[
 \sum_j c_j M_j\ge
 \frac{.561459\sum_j c_jH_j-.000282\sum_j|c_j|H_j}{.08}>.7497.
\]
This accounts for every negative coefficient with the correct upper error bound. The actual selected arithmetic comparison of Section 1 hence gives \(L(R_Y D\log n)\) at least .7497 prime-principal units up to arbitrarily small controlled errors.

## 4. Keep only the actual unresolved middle sector

The normalized pointwise giant condition \(\log_n q>.524\) implies \(q>N^{.5239}\) for all sufficiently large central N. Its extra possible low tag strip \((.5239,.524]\) is already *actually* compared by R20; the ordinary coefficient there is at most \(.0001/.08=1/800\), using \(\omega(u)\le1\). The high tag \(q>N^{.919}\) on composite rough n is also already compared by R20: its residual lies in angle \((.08,.081]\), hence is a prime, and the ordinary coefficient is \(\log(.081/.08)\). No true prime n is included in this high subtraction. These two already-priced endpoint contributions can be subtracted from the pointwise bound with actual, not hypothetical, errors. The linked integer script proves that the net principal is strictly greater than .736 after their upper bounds. Choose the controlled comparisons sufficiently accurate. We obtain
\[
 \boxed{\quad L(S_{\rm mid})\ge .735\,P_0\quad}
\]
on the actual near-half source sector of Round 20, both branches. This is a nontrivial portion of the complete ordinary principal \(\kappa P_0\), \(\kappa\simeq2.89\), certified in the [conservation note](fixed-even-nearhalf-conservation-and-positive-middle-lower-20270101.md). It is a pointwise minorant with an integer certificate and actual arithmetic evaluation, not a lower inferred from matching unweighted marginals.

As an equivalent useful quantitative consequence, combine it with the exact conservation relation \(L(S_{\rm mid})+L(\theta)=(\kappa+1)P_0+\text{small error}\) already proved there. The directed upper \(\kappa<2.895\) implies true prime-output upper \(L(\theta)\le(3.16+\varepsilon) P_0\) with the controlled parameters. This improves the .524 linear-sieve upper \(2/.524\simeq3.817\) on this specified actual selected measure. The possible remaining middle deficiency is still over two prime-principal units, so the quantitative bound does not close even the near-half balance or the global ordinary conjecture. The minorant is not optimized over every possible profile coefficient, and individual rank deficits remain unpriced. No general Goldbach proof is claimed.